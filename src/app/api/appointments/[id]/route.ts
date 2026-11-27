import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPortalSession } from "@/lib/auth";
import { TIME_LABELS, ensureDatabaseSeeded } from "@/lib/seed-data";

const ALLOWED_STATUSES = new Set([
  "AWAITING_CHECKIN",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
]);

function phoneMatches(storedPhone: string, providedPhone: string): boolean {
  const storedDigits = storedPhone.replace(/\D/g, "");
  const providedDigits = providedPhone.replace(/\D/g, "");
  if (storedDigits.length < 6 || providedDigits.length < 6) return false;
  const tail = providedDigits.slice(-8);
  return (
    storedDigits.endsWith(tail) ||
    providedDigits.endsWith(storedDigits.slice(-8))
  );
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await ensureDatabaseSeeded();
    const { id } = await params;
    const body = (await request.json()) as {
      status?: string;
      dateStr?: string;
      timeSlot?: string;
      format?: string;
      referenceCode?: string;
      phone?: string;
    };

    const existing = await prisma.appointment.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Appointment not found." },
        { status: 404 },
      );
    }

    const session = await getPortalSession();
    const isPatientVerified =
      Boolean(body.referenceCode) &&
      body.referenceCode?.trim().toUpperCase() === existing.referenceCode &&
      Boolean(body.phone) &&
      phoneMatches(existing.phone, body.phone ?? "");

    if (!session && !isPatientVerified) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const updateData: Record<string, string> = {};
    if (body.status) {
      if (!ALLOWED_STATUSES.has(body.status)) {
        return NextResponse.json(
          { ok: false, error: "Invalid appointment status." },
          { status: 400 },
        );
      }
      if (
        !session &&
        body.status !== "CANCELLED" &&
        body.status !== "AWAITING_CHECKIN"
      ) {
        return NextResponse.json(
          { ok: false, error: "Unauthorized status change." },
          { status: 403 },
        );
      }
      updateData.status = body.status;
    }

    if (body.dateStr?.trim()) {
      updateData.dateStr = body.dateStr.trim();
    }

    if (
      body.timeSlot === "morning" ||
      body.timeSlot === "afternoon" ||
      body.timeSlot === "evening"
    ) {
      updateData.timeSlot = body.timeSlot;
      updateData.timeLabel = TIME_LABELS[body.timeSlot];
    }

    if (body.format === "IN_PERSON" || body.format === "VIRTUAL") {
      updateData.format = body.format;
    }

    const appointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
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
          select: { id: true, rating: true },
        },
      },
    });

    return NextResponse.json({ ok: true, appointment });
  } catch (error) {
    console.error("PATCH /api/appointments/[id] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to update appointment." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getPortalSession();
    if (!session) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    await ensureDatabaseSeeded();
    const { id } = await params;
    await prisma.appointment.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Appointment not found." },
      { status: 404 },
    );
  }
}
