import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import { ensureDatabaseSeeded, formatShortDate } from "@/lib/seed-data";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { id } = await params;
    const body = (await request.json()) as {
      medication?: string;
      dosage?: string;
      instructions?: string;
      prescribedBy?: string;
    };

    const medication = body.medication?.trim() ?? "";
    const dosage = body.dosage?.trim() ?? "";
    if (!medication || !dosage) {
      return NextResponse.json(
        { ok: false, error: "Medication and dosage are required." },
        { status: 400 },
      );
    }

    const patient = await prisma.patient.findUnique({ where: { id } });
    if (!patient) {
      return NextResponse.json(
        { ok: false, error: "Patient not found." },
        { status: 404 },
      );
    }

    const defaultAuthor =
      patient.doctorId === "ebrahim"
        ? "Dr. Ebrahim Taha"
        : "Dr. Ahmed Nageeb Taha";

    const prescription = await prisma.prescription.create({
      data: {
        patientId: id,
        medication,
        dosage,
        instructions: body.instructions?.trim() || "Take as directed.",
        prescribedBy: body.prescribedBy?.trim() || defaultAuthor,
        prescribedAt: formatShortDate(),
      },
    });

    return NextResponse.json({ ok: true, prescription }, { status: 201 });
  } catch (error) {
    console.error("POST /api/patients/[id]/prescriptions failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save prescription." },
      { status: 500 },
    );
  }
}

