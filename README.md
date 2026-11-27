# AET Clinics

Bilingual (English & Arabic RTL) clinical platform and physician portal for **AET Clinics** in Sheikh Zayed City, Giza, Egypt — combining **Neurosurgery & Spine** (Dr. Ahmed Nageeb Taha) and **Psychiatry & Mental Health** (Dr. Ebrahim Taha).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Prisma + PostgreSQL**.

## Features

- **Public Clinical Site (EN / AR RTL)**: Home with interactive Symptom & Care Navigator, Neurosurgery & Spine with Remote MRI Second-Opinion flow, Psychiatry with 30-Day Roadmap & 4-4-4 Breathing Tool, About, and live Cairo-time clinic hours.
- **Database-Backed Booking & Self-Service**: Real-time Morning/Afternoon/Evening slot capacity checks, reference code generation (`AET-XXXXXX`), `.ics` calendar export, WhatsApp confirmation, and booking lookup to reschedule, cancel, or submit a verified rating.
- **Verified Patient Ratings & Reviews**: Star breakdown, Communication/Punctuality/Comfort sub-scores, anonymous posting option, Booking Reference verification, helpful voting, and consultant replies.
- **Protected Physician Portal (`/dashboard/doctor`)**: Signed HTTP-only cookie authentication (`/portal/login`), department switcher, appointment status management, Patient Directory, Patient Chart (timeline notes, prescriptions, print export), Diagnostic Vault, and Reviews/Inquiries moderation.

## Local Development

```bash
npm install
cp .env.example .env    # set your PostgreSQL DATABASE_URL and portal secret
npx prisma generate
npx prisma db push
npm run db:seed         # optional: database also auto-seeds on first API request
npm run dev
```

Default local Physician Portal passcode (when `PORTAL_PASSCODE` is unset): `AET-2026`. Always set `PORTAL_SESSION_SECRET` and `PORTAL_PASSCODE` in production.

## Deploy to Vercel + Neon Postgres (Fastest)

1. Push this repository to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. In your Vercel project, open **Storage → Create Database → Neon (Serverless Postgres)** and connect it (this sets `DATABASE_URL` automatically).
3. In **Settings → Environment Variables**, add:
   - `PORTAL_SESSION_SECRET` (random 32+ char string)
   - `PORTAL_PASSCODE` (clinic portal login passcode)
4. Trigger a **Redeploy** — `vercel.json` automatically runs `prisma generate`, `prisma db push`, and `next build`, and the app auto-seeds clinics, doctors, and initial records on first load.
