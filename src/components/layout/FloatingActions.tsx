"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";

export default function FloatingActions() {
  const { isAr } = useLocale();
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-2.5 no-print">
      {menuOpen && (
        <div
          className="w-72 sm:w-80 bg-white border border-border rounded-2xl shadow-xl p-4 flex flex-col gap-3"
          role="dialog"
          aria-label={isAr ? "تواصل سريع مع العيادة" : "Quick Clinic Contact"}
        >
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                {isAr ? "تواصل فوري" : "Direct Coordinator"}
              </p>
              <p className="text-sm font-bold text-ink">
                {isAr ? "اختر القسم للتواصل" : "Choose a Department"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="w-7 h-7 rounded-full hover:bg-slate-100 text-ink-3 flex items-center justify-center"
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              <i className="fa-solid fa-xmark text-xs" aria-hidden="true"></i>
            </button>
          </div>

          <a
            href={contact.whatsappAhmed}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-emerald-400 hover:bg-emerald-50/40 transition-colors"
          >
            <div>
              <p className="text-xs font-bold text-ink">
                {isAr ? "د. أحمد نجيب طه" : "Dr. Ahmed Nageeb Taha"}
              </p>
              <p className="text-[11px] text-ink-3">
                {isAr ? "جراحة المخ والأعصاب والعمود الفقري" : "Neurosurgery & Spine"}
              </p>
            </div>
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            </span>
          </a>

          <a
            href={contact.whatsappEbrahim}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-sky-400 hover:bg-sky-50/40 transition-colors"
          >
            <div>
              <p className="text-xs font-bold text-ink">
                {isAr ? "د. إبراهيم طه" : "Dr. Ebrahim Taha"}
              </p>
              <p className="text-[11px] text-ink-3">
                {isAr ? "الطب النفسي والاستشارات الأسرية" : "Psychiatry & Family Guidance"}
              </p>
            </div>
            <span className="w-8 h-8 rounded-full bg-sky-100 text-accent flex items-center justify-center shrink-0">
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            </span>
          </a>

          {pathname !== "/book" && (
            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary w-full text-xs py-2.5 justify-center"
            >
              <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
              {isAr ? "احجز موعدًا أونلاين" : "Book Appointment Online"}
            </Link>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-white border border-border text-ink-2 hover:text-accent hover:border-accent shadow-md flex items-center justify-center transition-all cursor-pointer"
            aria-label={isAr ? "العودة للأعلى" : "Back to top"}
            title={isAr ? "العودة للأعلى" : "Back to top"}
          >
            <i className="fa-solid fa-arrow-up text-sm" aria-hidden="true"></i>
          </button>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="h-11 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/20 flex items-center gap-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          aria-expanded={menuOpen}
          aria-label={isAr ? "واتساب وحجز سريع" : "Quick WhatsApp & Booking"}
        >
          <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true"></i>
          <span className="hidden sm:inline">
            {isAr ? "تواصل مباشر" : "Quick Connect"}
          </span>
        </button>
      </div>
    </div>
  );
}

