import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPortalSession } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seed-data";

function clampRating(val: unknown, fallback = 5): number {
  const num = typeof val === "number" ? Math.round(val) : fallback;
  return Math.min(5, Math.max(1, Number.isFinite(num) ? num : fallback));
}

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = request.nextUrl;
    const doctorId = searchParams.get("doctorId");
    const wantsHidden = searchParams.get("includeHidden") === "true";
    const includeHidden = wantsHidden && Boolean(await getPortalSession());
    const limitParam = Number.parseInt(searchParams.get("limit") ?? "", 10);

    const where: Record<string, unknown> = {};
    if (doctorId === "ahmed" || doctorId === "ebrahim") {
      where.doctorId = doctorId;
    }
    if (!includeHidden) {
      where.approved = true;
    }

    const allMatching = await prisma.review.findMany({
      where,
      include: {
        doctor: {
          select: {
            id: true,
            nameEn: true,
            nameAr: true,
            specialty: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const totalReviews = allMatching.length;
    const distribution: Record<1 | 2 | 3 | 4 | 5, number> = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    };

    let sumRating = 0;
    let sumComm = 0;
    let sumPunct = 0;
    let sumEnv = 0;

    for (const r of allMatching) {
      sumRating += r.rating;
      sumComm += r.communicationRating;
      sumPunct += r.punctualityRating;
      sumEnv += r.environmentRating;
      const star = clampRating(r.rating) as 1 | 2 | 3 | 4 | 5;
      distribution[star] += 1;
    }

    const round1 = (val: number) =>
      totalReviews > 0 ? Math.round((val / totalReviews) * 10) / 10 : 0;

    const reviews =
      Number.isFinite(limitParam) && limitParam > 0
        ? allMatching.slice(0, limitParam)
        : allMatching;

    return NextResponse.json({
      ok: true,
      reviews,
      stats: {
        averageRating: round1(sumRating),
        totalReviews,
        communicationAvg: round1(sumComm),
        punctualityAvg: round1(sumPunct),
        environmentAvg: round1(sumEnv),
        distribution,
      },
    });
  } catch (error) {
    console.error("GET /api/reviews failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load patient reviews." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = (await request.json()) as {
      doctorId?: string;
      rating?: number;
      communicationRating?: number;
      punctualityRating?: number;
      environmentRating?: number;
      patientName?: string;
      isAnonymous?: boolean;
      visitType?: string;
      referenceCode?: string;
      comment?: string;
    };

    const doctorId = body.doctorId === "ebrahim" ? "ebrahim" : "ahmed";
    const isAnonymous = Boolean(body.isAnonymous);
    const rawName = body.patientName?.trim() ?? "";
    const patientName = isAnonymous
      ? "Verified Patient"
      : rawName.length >= 2
        ? rawName
        : "Clinic Patient";
    const comment = body.comment?.trim() ?? "";

    if (comment.length < 8) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please write at least a short sentence about your experience.",
        },
        { status: 400 },
      );
    }

    const rating = clampRating(body.rating, 5);
    const communicationRating = clampRating(body.communicationRating, rating);
    const punctualityRating = clampRating(body.punctualityRating, rating);
    const environmentRating = clampRating(body.environmentRating, rating);
    const visitType = body.visitType === "VIRTUAL" ? "VIRTUAL" : "IN_PERSON";
    const refCode = body.referenceCode?.trim().toUpperCase() || null;

    let verified = false;
    let appointmentId: string | null = null;

    if (refCode) {
      const matchedApt = await prisma.appointment.findUnique({
        where: { referenceCode: refCode },
        include: { review: true },
      });

      if (matchedApt && matchedApt.doctorId === doctorId) {
        if (matchedApt.review) {
          return NextResponse.json(
            {
              ok: false,
              error: "A review has already been submitted for this booking reference.",
            },
            { status: 409 },
          );
        }
        verified = true;
        appointmentId = matchedApt.id;
      }
    }

    const review = await prisma.review.create({
      data: {
        doctorId,
        appointmentId,
        referenceCode: refCode,
        patientName,
        isAnonymous,
        rating,
        communicationRating,
        punctualityRating,
        environmentRating,
        visitType,
        comment,
        verified,
        approved: true,
      },
      include: {
        doctor: {
          select: {
            id: true,
            nameEn: true,
            nameAr: true,
            specialty: true,
          },
        },
      },
    });

    return NextResponse.json({ ok: true, review }, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save your review." },
      { status: 400 },
    );
  }
}

