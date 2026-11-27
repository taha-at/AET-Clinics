import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import {
  ensureDatabaseSeeded,
  formatShortDate,
  makeInitials,
  slugifyId,
} from "@/lib/seed-data";

export async function GET(request: NextRequest) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const doctorId = searchParams.get("doctorId");
    const q = searchParams.get("q")?.trim().toLowerCase() ?? "";

    const where: Record<string, unknown> = {};
    if (doctorId === "ahmed" || doctorId === "ebrahim") {
      where.doctorId = doctorId;
    }

    const allPatients = await prisma.patient.findMany({
      where,
      include: {
        _count: {
          select: {
            notes: true,
            prescriptions: true,
            records: true,
            appointments: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const patients = q
      ? allPatients.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.phone.toLowerCase().includes(q) ||
            p.condition.toLowerCase().includes(q) ||
            p.id.toLowerCase().includes(q),
        )
      : allPatients;

    return NextResponse.json({ ok: true, patients });
  } catch (error) {
    console.error("GET /api/patients failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load patients." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const body = (await request.json()) as {
      doctorId?: string;
      name?: string;
      age?: number;
      gender?: string;
      phone?: string;
      email?: string;
      condition?: string;
    };

    const doctorId = body.doctorId === "ebrahim" ? "ebrahim" : "ahmed";
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const condition = body.condition?.trim() ?? "";

    if (name.length < 2 || phone.length < 6 || condition.length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: "Name, phone number, and primary diagnosis are required.",
        },
        { status: 400 },
      );
    }

    const todayFormatted = formatShortDate();
    const id = `${slugifyId(name)}-${Math.floor(100 + Math.random() * 900)}`;

    const patient = await prisma.patient.create({
      data: {
        id,
        doctorId,
        name,
        initials: makeInitials(name),
        age: Number.isFinite(body.age) && Number(body.age) > 0 ? Number(body.age) : 35,
        gender: body.gender?.trim() || "Not specified",
        dob: "Registered in clinic",
        phone,
        email: body.email?.trim() || "Not provided",
        condition,
        lastVisit: todayFormatted,
        status: "Under Assessment",
        notes: {
          create: {
            title: "Patient Registered",
            author:
              doctorId === "ebrahim"
                ? "Dr. Ebrahim Taha"
                : "Dr. Ahmed Nageeb Taha",
            body: `Registered for ${condition}.`,
          },
        },
      },
    });

    return NextResponse.json({ ok: true, patient }, { status: 201 });
  } catch (error) {
    console.error("POST /api/patients failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to register patient." },
      { status: 400 },
    );
  }
}

