import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

export async function GET(request: NextRequest) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const doctorId = request.nextUrl.searchParams.get("doctorId");
    const where =
      doctorId === "ahmed" || doctorId === "ebrahim" ? { doctorId } : {};

    const inquiries = await prisma.pathInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ ok: true, inquiries });
  } catch (error) {
    console.error("GET /api/inquiries failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load inquiries." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = (await request.json()) as {
      doctorId?: string;
      forWhom?: string;
      concernTags?: string[];
      story?: string;
      locale?: string;
    };

    const forWhom = body.forWhom?.trim() || "Myself";
    const concernTags = Array.isArray(body.concernTags)
      ? body.concernTags.join(", ")
      : "";
    const story = body.story?.trim() || "Initial assessment inquiry submitted.";

    const inquiry = await prisma.pathInquiry.create({
      data: {
        doctorId: body.doctorId === "ahmed" ? "ahmed" : "ebrahim",
        forWhom,
        concernTags,
        story,
        locale: body.locale === "ar" ? "ar" : "en",
        status: "NEW",
      },
    });

    return NextResponse.json({ ok: true, inquiry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/inquiries failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save assessment inquiry." },
      { status: 400 },
    );
  }
}

