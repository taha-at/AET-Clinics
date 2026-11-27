import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import seedRecords from "@/lib/seed-records.json";

export const SLOT_CAPACITY = 4;

export const TIME_LABELS = {
  morning: "10:00 AM",
  afternoon: "01:30 PM",
  evening: "06:00 PM",
} as const;

export function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function slugifyId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `patient-${Date.now()}`;
}

export function formatShortDate(date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

let seedPromise: Promise<void> | null = null;

export async function seedDatabase(client: PrismaClient = prisma): Promise<void> {
  const existingDoctors = await client.doctor.count();
  if (existingDoctors > 0) return;

  await client.clinic.upsert({
    where: { id: seedRecords.clinic.id },
    update: {},
    create: seedRecords.clinic,
  });

  for (const doc of seedRecords.doctors) {
    await client.doctor.upsert({
      where: { id: doc.id },
      update: {},
      create: doc,
    });
  }

  for (const p of seedRecords.patients) {
    await client.patient.upsert({
      where: { id: p.id },
      update: {},
      create: {
        id: p.id,
        doctorId: p.doctorId,
        initials: p.initials,
        name: p.name,
        age: p.age,
        gender: p.gender,
        dob: p.dob,
        phone: p.phone,
        email: p.email,
        condition: p.condition,
        lastVisit: p.lastVisit,
        status: p.status,
        notes: {
          create: p.notes,
        },
        prescriptions: {
          create: p.prescriptions,
        },
      },
    });
  }

  const createdAppointmentIds = new Map<string, string>();
  for (const apt of seedRecords.appointments) {
    const row = await client.appointment.upsert({
      where: { referenceCode: apt.referenceCode },
      update: {},
      create: apt,
    });
    createdAppointmentIds.set(apt.referenceCode, row.id);
  }

  const existingRecords = await client.medicalRecord.count();
  if (existingRecords === 0) {
    for (const rec of seedRecords.records) {
      await client.medicalRecord.create({ data: rec });
    }
  }

  const existingReviews = await client.review.count();
  if (existingReviews === 0) {
    for (const rev of seedRecords.reviews) {
      const linkedAptId = rev.referenceCode
        ? createdAppointmentIds.get(rev.referenceCode)
        : undefined;

      await client.review.create({
        data: {
          doctorId: rev.doctorId,
          appointmentId: linkedAptId ?? null,
          referenceCode: rev.referenceCode ?? null,
          patientName: rev.patientName,
          isAnonymous: rev.isAnonymous,
          rating: rev.rating,
          communicationRating: rev.communicationRating,
          punctualityRating: rev.punctualityRating,
          environmentRating: rev.environmentRating,
          visitType: rev.visitType,
          comment: rev.comment,
          doctorReply: rev.doctorReply ?? null,
          doctorRepliedAt: rev.doctorReply ? new Date() : null,
          verified: rev.verified,
          approved: true,
          helpfulCount: rev.helpfulCount,
        },
      });
    }
  }

  const existingInquiries = await client.pathInquiry.count();
  if (existingInquiries === 0) {
    for (const inq of seedRecords.inquiries) {
      await client.pathInquiry.create({ data: inq });
    }
  }
}

export function ensureDatabaseSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = seedDatabase(prisma).catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

