import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import { ensureDatabaseSeeded, formatShortDate } from "@/lib/seed-data";

const TYPE_ICONS: Record<string, string> = {
  "Imaging / MRI": "fa-solid fa-file-image text-sky-600",
  Radiology: "fa-solid fa-x-ray text-purple-600",
  "Lab Report": "fa-solid fa-file-pdf text-red-500",
  "Diagnostic Study": "fa-solid fa-file-waveform text-amber-500",
  Assessment: "fa-solid fa-clipboard-check text-emerald-600",
};

export async function GET(request: NextRequest) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const doctorId = searchParams.get("doctorId");
    const type = searchParams.get("type");
    const q = searchParams.get("q")?.trim().toLowerCase() ?? "";

    const where: Record<string, string> = {};
    if (doctorId === "ahmed" || doctorId === "ebrahim") {
      where.doctorId = doctorId;
    }
    if (type && type !== "All") {
      where.type = type;
    }

    const rows = await prisma.medicalRecord.findMany({
      where,
      include: {
        patient: {
          select: { name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const mapped = rows.map((r) => ({
      id: r.id,
      doctorId: r.doctorId,
      patientId: r.patientId,
      patientName: r.patient.name,
      title: r.title,
      type: r.type,
      icon: r.icon,
      date: r.dateLabel,
      size: r.sizeLabel,
      status: r.status,
      summary: r.summary,
    }));

    const records = q
      ? mapped.filter(
          (rec) =>
            rec.title.toLowerCase().includes(q) ||
            rec.patientName.toLowerCase().includes(q) ||
            rec.type.toLowerCase().includes(q),
        )
      : mapped;

    return NextResponse.json({ ok: true, records });
  } catch (error) {
    console.error("GET /api/records failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load diagnostic records." },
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
      patientId?: string;
      title?: string;
      type?: string;
      sizeLabel?: string;
      status?: string;
      summary?: string;
    };

    const patientId = body.patientId?.trim() ?? "";
    const title = body.title?.trim() ?? "";
    const type = body.type?.trim() || "Imaging / MRI";
    const summary = body.summary?.trim() ?? "";

    if (!patientId || title.length < 3 || summary.length < 5) {
      return NextResponse.json(
        {
          ok: false,
          error: "Patient, diagnostic title, and clinical summary are required.",
        },
        { status: 400 },
      );
    }

    const patient = await prisma.patient.findUnique({ where: { id: patientId } });
    if (!patient) {
      return NextResponse.json(
        { ok: false, error: "Selected patient not found." },
        { status: 404 },
      );
    }

    const record = await prisma.medicalRecord.create({
      data: {
        doctorId: body.doctorId === "ebrahim" ? "ebrahim" : patient.doctorId,
        patientId,
        title,
        type,
        icon: TYPE_ICONS[type] ?? "fa-solid fa-file-medical text-sky-600",
        dateLabel: formatShortDate(),
        sizeLabel: body.sizeLabel?.trim() || "2.4 MB",
        status: body.status?.trim() || "Verified",
        summary,
      },
      include: {
        patient: { select: { name: true } },
      },
    });

    return NextResponse.json({ ok: true, record }, { status: 201 });
  } catch (error) {
    console.error("POST /api/records failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to log diagnostic record." },
      { status: 400 },
    );
  }
}

