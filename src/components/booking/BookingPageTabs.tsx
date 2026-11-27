"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/lib/locale-context";
import BookingForm from "@/components/booking/BookingForm";
import AppointmentLookup from "@/components/booking/AppointmentLookup";

export default function BookingPageTabs() {
  const { isAr } = useLocale();
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "manage" ? "manage" : "book";

  const [tab, setTab] = useState<"book" | "manage">(initialTab);
  const [prefillRef, setPrefillRef] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-center">
        <div className="inline-flex p-1 bg-slate-100 border border-border rounded-full shadow-2xs">
          <button
            type="button"
            onClick={() => setTab("book")}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              tab === "book"
                ? "bg-accent text-white shadow-xs"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            <i className="fa-regular fa-calendar-check me-1.5" aria-hidden="true"></i>
            {isAr ? "حجز موعد جديد" : "Book New Appointment"}
          </button>
          <button
            type="button"
            onClick={() => setTab("manage")}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              tab === "manage"
                ? "bg-accent text-white shadow-xs"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            <i className="fa-solid fa-sliders me-1.5" aria-hidden="true"></i>
            {isAr ? "متابعة / تعديل / تقييم" : "Manage & Rate Visit"}
          </button>
        </div>
      </div>

      {tab === "book" ? (
        <BookingForm
          onSwitchToManage={(refCode) => {
            if (refCode) setPrefillRef(refCode);
            setTab("manage");
          }}
        />
      ) : (
        <AppointmentLookup initialRef={prefillRef} />
      )}
    </div>
  );
}

