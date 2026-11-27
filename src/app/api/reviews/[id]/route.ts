import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPortalSession } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await ensureDatabaseSeeded();
    const { id } = await params;
    const body = (await request.json()) as {
      action?: string;
      doctorReply?: string;
      approved?: boolean;
    };

    if (body.action === "helpful") {
      const review = await prisma.review.update({
        where: { id },
        data: { helpfulCount: { increment: 1 } },
      });
      return NextResponse.json({ ok: true, review });
    }

    const session = await getPortalSession();
    if (!session) {
      return NextResponse.json(
        { ok: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const data: Record<string, unknown> = {};
    if (typeof body.doctorReply === "string") {
      const trimmed = body.doctorReply.trim();
      data.doctorReply = trimmed || null;
      data.doctorRepliedAt = trimmed ? new Date() : null;
    }
    if (typeof body.approved === "boolean") {
      data.approved = body.approved;
    }

    const review = await prisma.review.update({
      where: { id },
      data,
    });
    return NextResponse.json({ ok: true, review });
  } catch (error) {
    console.error("PATCH /api/reviews/[id] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to update review." },
      { status: 404 },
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
    await prisma.review.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Review not found." },
      { status: 404 },
    );
  }
}
