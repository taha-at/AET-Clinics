import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const ref = searchParams.get("ref")?.trim().toUpperCase() ?? "";
    const phone = searchParams.get("phone")?.trim() ?? "";

    if (!ref || !phone) {
      return NextResponse.json(
        {
          ok: false,
          error: "Booking reference code and phone number are both required.",
        },
        { status: 400 },
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 6) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number." },
        { status: 400 },
      );
    }

    const appointment = await prisma.appointment.findUnique({
      where: { referenceCode: ref },
      include: {
        doctor: {
          select: {
            id: true,
            nameEn: true,
            nameAr: true,
            titleEn: true,
            titleAr: true,
            specialty: true,
            phone: true,
            whatsapp: true,
          },
        },
        review: true,
      },
    });

    if (!appointment) {
      return NextResponse.json(
        { ok: false, error: "No appointment found with that reference code." },
        { status: 404 },
      );
    }

    const storedDigits = appointment.phone.replace(/\D/g, "");
    const tail = phoneDigits.slice(-8);
    if (!storedDigits.endsWith(tail) && !phoneDigits.endsWith(storedDigits.slice(-8))) {
      return NextResponse.json(
        {
          ok: false,
          error: "Phone number does not match this booking reference.",
        },
        { status: 403 },
      );
    }

    return NextResponse.json({
      ok: true,
      appointment,
      hasReview: Boolean(appointment.review),
    });
  } catch (error) {
    console.error("GET /api/appointments/lookup failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to look up appointment." },
      { status: 500 },
    );
  }
}

