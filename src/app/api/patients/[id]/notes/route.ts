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
      title?: string;
      body?: string;
      author?: string;
      attachmentLabel?: string;
    };

    const noteText = body.body?.trim() ?? "";
    if (!noteText) {
      return NextResponse.json(
        { ok: false, error: "Clinical note text cannot be empty." },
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

    const [note] = await prisma.$transaction([
      prisma.clinicalNote.create({
        data: {
          patientId: id,
          title: body.title?.trim() || "Clinical Progress Note",
          body: noteText,
          author: body.author?.trim() || defaultAuthor,
          attachmentLabel: body.attachmentLabel?.trim() || null,
        },
      }),
      prisma.patient.update({
        where: { id },
        data: { lastVisit: formatShortDate() },
      }),
    ]);

    return NextResponse.json({ ok: true, note }, { status: 201 });
  } catch (error) {
    console.error("POST /api/patients/[id]/notes failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save clinical note." },
      { status: 500 },
    );
  }
}

