import fs from "node:fs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const seedRecords = JSON.parse(
  fs.readFileSync(new URL("../src/lib/seed-records.json", import.meta.url), "utf8"),
);

async function main() {
  const existingDoctors = await prisma.doctor.count();
  if (existingDoctors > 0) {
    console.log("Database already seeded.");
    return;
  }

  await prisma.clinic.upsert({
    where: { id: seedRecords.clinic.id },
    update: {},
    create: seedRecords.clinic,
  });

  for (const doc of seedRecords.doctors) {
    await prisma.doctor.upsert({
      where: { id: doc.id },
      update: {},
      create: doc,
    });
  }

  for (const p of seedRecords.patients) {
    await prisma.patient.upsert({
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
        notes: { create: p.notes },
        prescriptions: { create: p.prescriptions },
      },
    });
  }

  const createdAppointmentIds = new Map();
  for (const apt of seedRecords.appointments) {
    const row = await prisma.appointment.upsert({
      where: { referenceCode: apt.referenceCode },
      update: {},
      create: apt,
    });
    createdAppointmentIds.set(apt.referenceCode, row.id);
  }

  for (const rec of seedRecords.records) {
    await prisma.medicalRecord.create({ data: rec });
  }

  for (const rev of seedRecords.reviews) {
    const linkedAptId = rev.referenceCode
      ? createdAppointmentIds.get(rev.referenceCode)
      : undefined;

    await prisma.review.create({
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

  for (const inq of seedRecords.inquiries) {
    await prisma.pathInquiry.create({ data: inq });
  }

  console.log("Seeded AET Clinics SQLite database successfully.");
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

