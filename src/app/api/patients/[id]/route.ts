import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { id } = await params;

    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        notes: { orderBy: { createdAt: "desc" } },
        prescriptions: { orderBy: { createdAt: "desc" } },
        records: { orderBy: { createdAt: "desc" } },
        appointments: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!patient) {
      return NextResponse.json(
        { ok: false, error: "Patient not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, patient });
  } catch (error) {
    console.error("GET /api/patients/[id] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load patient chart." },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { id } = await params;
    const body = (await request.json()) as {
      status?: string;
      condition?: string;
      phone?: string;
      email?: string;
    };

    const data: Record<string, string> = {};
    if (body.status?.trim()) data.status = body.status.trim();
    if (body.condition?.trim()) data.condition = body.condition.trim();
    if (body.phone?.trim()) data.phone = body.phone.trim();
    if (body.email?.trim()) data.email = body.email.trim();

    const patient = await prisma.patient.update({
      where: { id },
      data,
    });

    return NextResponse.json({ ok: true, patient });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to update patient." },
      { status: 404 },
    );
  }
}

