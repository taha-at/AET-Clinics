import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePortalAuth } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const authErr = await requirePortalAuth();
    if (authErr) return authErr;

    await ensureDatabaseSeeded();
    const { id } = await params;
    const body = (await request.json()) as { status?: string };
    const status =
      body.status === "REVIEWED" || body.status === "CONVERTED"
        ? body.status
        : "REVIEWED";

    const inquiry = await prisma.pathInquiry.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ ok: true, inquiry });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Inquiry not found." },
      { status: 404 },
    );
  }
}

