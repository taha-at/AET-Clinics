"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { isAr } = useLocale();

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full bg-bg-secondary border border-border rounded-3xl p-8 sm:p-12 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl mx-auto mb-5 border border-amber-100">
          <i className="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
        </div>
        <span className="eyebrow">{isAr ? "تنبيه تقني" : "Temporary Issue"}</span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink mb-3">
          {isAr ? "حدث خطأ غير متوقع" : "Something went wrong"}
        </h1>
        <p className="text-sm sm:text-base text-ink-3 mb-8 leading-relaxed">
          {isAr
            ? "نعتذر عن هذا الخلل المؤقت. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية."
            : "We apologize for the interruption. Please try reloading this view or return to the home page."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary text-sm">
            <i className="fa-solid fa-rotate-right" aria-hidden="true"></i>
            {isAr ? "إعادة المحاولة" : "Try Again"}
          </button>
          <Link href="/" className="btn btn-outline text-sm">
            {isAr ? "الرئيسية" : "Back to Home"}
          </Link>
        </div>
      </div>
    </main>
  );
}

