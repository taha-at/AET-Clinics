import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { SLOT_CAPACITY, ensureDatabaseSeeded } from "@/lib/seed-data";

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const specialty = searchParams.get("specialty");
    const date = searchParams.get("date");

    const doctorId = specialty === "psychiatry" ? "ebrahim" : "ahmed";
    if (!date) {
      return NextResponse.json({
        ok: true,
        slots: {
          morning: { booked: 0, capacity: SLOT_CAPACITY, available: SLOT_CAPACITY },
          afternoon: { booked: 0, capacity: SLOT_CAPACITY, available: SLOT_CAPACITY },
          evening: { booked: 0, capacity: SLOT_CAPACITY, available: SLOT_CAPACITY },
        },
      });
    }

    const appointments = await prisma.appointment.findMany({
      where: {
        doctorId,
        dateStr: date,
        status: { not: "CANCELLED" },
      },
      select: { timeSlot: true },
    });

    const counts = { morning: 0, afternoon: 0, evening: 0 };
    for (const apt of appointments) {
      if (
        apt.timeSlot === "morning" ||
        apt.timeSlot === "afternoon" ||
        apt.timeSlot === "evening"
      ) {
        counts[apt.timeSlot] += 1;
      }
    }

    return NextResponse.json({
      ok: true,
      date,
      doctorId,
      slots: {
        morning: {
          booked: counts.morning,
          capacity: SLOT_CAPACITY,
          available: Math.max(0, SLOT_CAPACITY - counts.morning),
        },
        afternoon: {
          booked: counts.afternoon,
          capacity: SLOT_CAPACITY,
          available: Math.max(0, SLOT_CAPACITY - counts.afternoon),
        },
        evening: {
          booked: counts.evening,
          capacity: SLOT_CAPACITY,
          available: Math.max(0, SLOT_CAPACITY - counts.evening),
        },
      },
    });
  } catch (error) {
    console.error("GET /api/appointments/availability failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to check slot availability." },
      { status: 500 },
    );
  }
}

