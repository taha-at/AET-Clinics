import { Suspense } from "react";
import type { Metadata } from "next";
import BookingPageHeader from "@/components/booking/BookingPageHeader";
import BookingPageTabs from "@/components/booking/BookingPageTabs";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book an in-person or virtual consultation with AET Clinics' leading specialists in neurosurgery and psychiatry in Sheikh Zayed City.",
};

export default function BookAppointment() {
  return (
    <main
      id="main-content"
      className="pt-[calc(var(--nav-height)+2.5rem)] sm:pt-[calc(var(--nav-height)+3.5rem)] pb-20 min-h-screen bg-bg"
    >
      <div className="container max-w-3xl">
        <BookingPageHeader />

        <Suspense
          fallback={
            <div className="p-12 text-center text-ink-3 bg-white border border-border rounded-2xl">
              Loading appointment form...
            </div>
          }
        >
          <BookingPageTabs />
        </Suspense>
      </div>
    </main>
  );
}
