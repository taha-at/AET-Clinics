import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPortalSession } from "@/lib/auth";
import {
  SLOT_CAPACITY,
  TIME_LABELS,
  ensureDatabaseSeeded,
  formatShortDate,
  makeInitials,
  slugifyId,
} from "@/lib/seed-data";

interface AppointmentPayload {
  specialty?: string;
  appointmentType?: string;
  visitReason?: string;
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  timeSlot?: string;
  notes?: string;
}

export async function GET(request: NextRequest) {
  try {
    const session = await getPortalSession();
    if (!session) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const doctorId = searchParams.get("doctorId");
    const status = searchParams.get("status");
    const format = searchParams.get("format");

    const where: Record<string, string> = {};
    if (doctorId === "ahmed" || doctorId === "ebrahim") {
      where.doctorId = doctorId;
    }
    if (status && status !== "ALL") {
      where.status = status;
    }
    if (format && format !== "ALL") {
      where.format = format;
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        doctor: {
          select: {
            id: true,
            nameEn: true,
            nameAr: true,
            specialty: true,
          },
        },
        review: {
          select: {
            id: true,
            rating: true,
          },
        },
      },
      orderBy: [{ createdAt: "desc" }],
    });

    return NextResponse.json({ ok: true, appointments });
  } catch (error) {
    console.error("GET /api/appointments failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load appointments." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = (await request.json()) as AppointmentPayload;

    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() || "Not provided";
    const specialty =
      body.specialty === "psychiatry" ? "psychiatry" : "neurosurgery";
    const doctorId = specialty === "psychiatry" ? "ebrahim" : "ahmed";
    const format = body.appointmentType === "virtual" ? "VIRTUAL" : "IN_PERSON";
    const visitReason = body.visitReason?.trim() || "First Consultation";
    const dateStr = body.date?.trim() || "Earliest available";
    const timeSlot =
      body.timeSlot === "afternoon" || body.timeSlot === "evening"
        ? body.timeSlot
        : "morning";
    const timeLabel = TIME_LABELS[timeSlot];
    const notes = body.notes?.trim() || "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid full name." },
        { status: 400 },
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone or WhatsApp number." },
        { status: 400 },
      );
    }

    // Check slot capacity when a specific calendar date was chosen
    if (dateStr !== "Earliest available") {
      const bookedCount = await prisma.appointment.count({
        where: {
          doctorId,
          dateStr,
          timeSlot,
          status: { not: "CANCELLED" },
        },
      });
      if (bookedCount >= SLOT_CAPACITY) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "This time slot is now full for the selected date. Please pick another time slot or date.",
          },
          { status: 409 },
        );
      }
    }

    const referenceCode = `AET-${Math.floor(100000 + Math.random() * 900000)}`;
    const todayFormatted = formatShortDate();
    const initials = makeInitials(name);

    const existingPatients = await prisma.patient.findMany({
      where: { doctorId },
      select: { id: true, phone: true },
    });
    const last8 = digits.slice(-8);
    const matchedPatient = existingPatients.find((p) =>
      p.phone.replace(/\D/g, "").endsWith(last8),
    );

    const patientId =
      matchedPatient?.id ?? `${slugifyId(name)}-${referenceCode.toLowerCase()}`;

    const appointment = await prisma.$transaction(async (tx) => {
      if (!matchedPatient) {
        await tx.patient.create({
          data: {
            id: patientId,
            doctorId,
            name,
            initials,
            age: 35,
            gender: "Not specified",
            dob: "Pending intake",
            phone,
            email,
            condition: visitReason,
            status: "New Web Request",
            lastVisit: dateStr !== "Earliest available" ? dateStr : todayFormatted,
          },
        });
      } else {
        await tx.patient.update({
          where: { id: patientId },
          data: {
            lastVisit: dateStr !== "Earliest available" ? dateStr : todayFormatted,
          },
        });
      }

      await tx.clinicalNote.create({
        data: {
          patientId,
          title: `Web Booking (${referenceCode})`,
          author: "Online Reservation System",
          body:
            notes ||
            `Requested ${format === "VIRTUAL" ? "Virtual Telehealth" : "In-Person"} ${visitReason}. Preferred date: ${dateStr} (${timeLabel}).`,
        },
      });

      return tx.appointment.create({
        data: {
          referenceCode,
          doctorId,
          patientId,
          patientName: name,
          phone,
          email: email === "Not provided" ? null : email,
          specialty,
          format,
          visitReason,
          dateStr,
          timeSlot,
          timeLabel,
          notes: notes || null,
          status: "AWAITING_CHECKIN",
          source: "WEB_BOOKING",
        },
      });
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode: appointment.referenceCode,
        appointment,
        createdAt: appointment.createdAt.toISOString(),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/appointments failed:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid booking request payload." },
      { status: 400 },
    );
  }
}
