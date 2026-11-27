"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export default function NotFound() {
  const { isAr } = useLocale();

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full bg-bg-secondary border border-border rounded-3xl p-8 sm:p-12 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 text-accent flex items-center justify-center text-2xl mx-auto mb-5 border border-sky-100">
          <i className="fa-solid fa-compass" aria-hidden="true"></i>
        </div>
        <span className="eyebrow">404</span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink mb-3">
          {isAr ? "لم نتمكن من العثور على هذه الصفحة" : "We couldn't find that page"}
        </h1>
        <p className="text-sm sm:text-base text-ink-3 mb-8 leading-relaxed">
          {isAr
            ? "ربما تغيّر رابط الصفحة أو لم يعد متاحًا. يمكنك العودة للرئيسية أو حجز استشارتك مباشرة."
            : "The link may have moved or is no longer available. You can return home, explore our departments, or book an appointment directly."}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary text-sm">
            <i className="fa-solid fa-house" aria-hidden="true"></i>
            {isAr ? "الرئيسية" : "Back to Home"}
          </Link>
          <Link href="/book" className="btn btn-outline text-sm">
            <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
            {isAr ? "حجز موعد" : "Book Appointment"}
          </Link>
        </div>

        <div className="mt-7 pt-6 border-t border-border flex flex-wrap justify-center gap-4 text-xs font-semibold text-accent">
          <Link href="/neurosurgery" className="hover:underline">
            {isAr ? "قسم جراحة الأعصاب" : "Neurosurgery"}
          </Link>
          <span className="text-border">·</span>
          <Link href="/psychiatry" className="hover:underline">
            {isAr ? "قسم الطب النفسي" : "Psychiatry"}
          </Link>
          <span className="text-border">·</span>
          <Link href="/about" className="hover:underline">
            {isAr ? "عن العيادة" : "About AET Clinics"}
          </Link>
        </div>
      </div>
    </main>
  );
}

