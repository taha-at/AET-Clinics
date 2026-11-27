"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePortalDoctor } from "@/lib/portal-doctor";

interface DbAppointment {
  id: string;
  referenceCode: string;
  doctorId: string;
  patientId: string;
  patientName: string;
  phone: string;
  format: "IN_PERSON" | "VIRTUAL";
  visitReason: string;
  dateStr: string;
  timeLabel: string;
  notes: string | null;
  status: "AWAITING_CHECKIN" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  source: "WEB_BOOKING" | "CLINIC_DESK";
  review?: { id: string; rating: number } | null;
}

type FilterTab = "all" | "IN_PERSON" | "VIRTUAL" | "WEB_BOOKING";

const STATUS_BADGE: Record<DbAppointment["status"], string> = {
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  AWAITING_CHECKIN: "bg-amber-100 text-amber-800",
  COMPLETED: "bg-sky-100 text-sky-800",
  CANCELLED: "bg-slate-200 text-slate-600",
};

const STATUS_TEXT: Record<DbAppointment["status"], string> = {
  CONFIRMED: "Confirmed",
  AWAITING_CHECKIN: "Awaiting Check-in",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function DoctorDashboard() {
  const activeDoctor = usePortalDoctor();
  const [appointments, setAppointments] = useState<DbAppointment[]>([]);
  const [patientCount, setPatientCount] = useState(0);
  const [avgRating, setAvgRating] = useState(5.0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [telehealthApt, setTelehealthApt] = useState<DbAppointment | null>(null);

  const loadDashboard = useCallback(async () => {
    try {
      const [aptRes, patRes, revRes] = await Promise.all([
        fetch(`/api/appointments?doctorId=${activeDoctor}`),
        fetch(`/api/patients?doctorId=${activeDoctor}`),
        fetch(`/api/reviews?doctorId=${activeDoctor}`),
      ]);
      if (aptRes.ok) {
        const d = (await aptRes.json()) as { appointments?: DbAppointment[] };
        setAppointments(d.appointments ?? []);
      }
      if (patRes.ok) {
        const p = (await patRes.json()) as { patients?: unknown[] };
        setPatientCount(p.patients?.length ?? 0);
      }
      if (revRes.ok) {
        const r = (await revRes.json()) as {
          stats?: { averageRating: number; totalReviews: number };
        };
        setAvgRating(r.stats?.averageRating ?? 5.0);
        setTotalReviews(r.stats?.totalReviews ?? 0);
      }
    } finally {
      setLoading(false);
    }
  }, [activeDoctor]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleStatusChange = async (
    id: string,
    status: DbAppointment["status"],
  ) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a)),
    );
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === "all") return true;
    if (filter === "WEB_BOOKING") return apt.source === "WEB_BOOKING";
    return apt.format === filter;
  });

  const inPersonCount = appointments.filter(
    (a) => a.format === "IN_PERSON" && a.status !== "CANCELLED",
  ).length;
  const virtualCount = appointments.filter(
    (a) => a.format === "VIRTUAL" && a.status !== "CANCELLED",
  ).length;
  const isPsych = activeDoctor === "ebrahim";

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink">
            {isPsych
              ? "Welcome back, Dr. Ebrahim Taha"
              : "Welcome back, Dr. Ahmed Nageeb Taha"}
          </h1>
          <p className="text-ink-3 text-sm mt-1">
            {isPsych
              ? "Psychiatry & psychotherapy agenda, telehealth sessions, and patient ratings."
              : "Neurosurgical department agenda, MRI reviews, and patient ratings."}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/book?specialty=${isPsych ? "psychiatry" : "neurosurgery"}`}
            className="btn btn-primary text-sm"
          >
            <i className="fa-solid fa-plus" aria-hidden="true"></i> New Booking
          </Link>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-semibold tracking-wider text-ink-3">
              Scheduled Appointments
            </span>
            <span className="w-8 h-8 rounded-lg bg-sky-50 text-accent flex items-center justify-center text-sm">
              <i className="fa-solid fa-calendar-check" aria-hidden="true"></i>
            </span>
          </div>
          <p className="text-2xl font-bold text-ink">{appointments.length}</p>
          <p className="text-xs text-emerald-600 mt-1 font-medium">
            {inPersonCount} In-Person · {virtualCount} Virtual
          </p>
        </div>

        <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-semibold tracking-wider text-ink-3">
              Active Patient Files
            </span>
            <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">
              <i className="fa-solid fa-user-group" aria-hidden="true"></i>
            </span>
          </div>
          <p className="text-2xl font-bold text-ink">{patientCount}</p>
          <p className="text-xs text-ink-3 mt-1 font-medium">
            Persisted in SQLite EHR
          </p>
        </div>

        <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-semibold tracking-wider text-ink-3">
              Patient Rating
            </span>
            <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center text-sm">
              <i className="fa-solid fa-star" aria-hidden="true"></i>
            </span>
          </div>
          <p className="text-2xl font-bold text-ink">
            {avgRating.toFixed(1)} <span className="text-sm text-ink-3">/ 5.0</span>
          </p>
          <Link
            href="/dashboard/doctor/reviews"
            className="text-xs text-accent mt-1 font-medium inline-block hover:underline"
          >
            {totalReviews} verified &amp; patient reviews →
          </Link>
        </div>
      </div>

      {/* Appointments List */}
      <section className="bg-bg-secondary border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-border bg-slate-50/60 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h2 className="text-lg font-bold text-ink">Clinic Schedule</h2>
            <p className="text-xs text-ink-3">
              Sheikh Zayed Consultation Suite &amp; Online Telehealth
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "IN_PERSON", label: "In-Person" },
                { id: "VIRTUAL", label: "Virtual" },
                { id: "WEB_BOOKING", label: "Web Bookings" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-accent text-white border-accent"
                    : "bg-white text-ink-2 border-border hover:border-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border">
          {loading ? (
            <div className="p-10 text-center text-sm text-ink-3">
              Loading schedule from database...
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-3">
              No appointments match this filter yet.
            </div>
          ) : (
            filteredAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="text-center w-24 shrink-0">
                    <p className="text-base font-bold text-ink">{apt.timeLabel}</p>
                    <p className="text-[11px] text-ink-3">{apt.dateStr}</p>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] uppercase font-semibold ${
                        apt.format === "VIRTUAL"
                          ? "bg-sky-100 text-accent"
                          : "bg-slate-100 text-ink-3"
                      }`}
                    >
                      {apt.format === "VIRTUAL" ? "Virtual" : "In-Person"}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-base shrink-0">
                    {initialsFromName(apt.patientName)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/dashboard/doctor/patient/${apt.patientId}`}
                        className="text-base font-bold text-accent hover:underline flex items-center gap-1.5"
                      >
                        {apt.patientName}
                        <i
                          className="fa-solid fa-arrow-up-right-from-square text-xs"
                          aria-hidden="true"
                        ></i>
                      </Link>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-accent border border-sky-200 font-mono">
                        {apt.referenceCode}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-3 mt-0.5">
                      {apt.visitReason}
                      {apt.notes ? ` — ${apt.notes}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-end lg:self-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      STATUS_BADGE[apt.status]
                    }`}
                  >
                    {STATUS_TEXT[apt.status]}
                  </span>

                  {apt.status === "AWAITING_CHECKIN" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(apt.id, "CONFIRMED")}
                      className="btn btn-outline text-xs px-3 py-1.5"
                    >
                      Confirm
                    </button>
                  )}

                  {apt.status === "CONFIRMED" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(apt.id, "COMPLETED")}
                      className="btn btn-outline text-xs px-3 py-1.5"
                    >
                      Mark Done
                    </button>
                  )}

                  {apt.status !== "CANCELLED" && apt.status !== "COMPLETED" && (
                    <button
                      type="button"
                      onClick={() => handleStatusChange(apt.id, "CANCELLED")}
                      className="btn btn-outline text-xs px-3 py-1.5 text-red-600 border-red-200"
                    >
                      Cancel
                    </button>
                  )}

                  {apt.format === "VIRTUAL" && apt.status !== "CANCELLED" && (
                    <button
                      type="button"
                      onClick={() => setTelehealthApt(apt)}
                      className="btn btn-primary text-xs px-3 py-1.5"
                    >
                      <i className="fa-solid fa-video" aria-hidden="true"></i>
                      Start Call
                    </button>
                  )}

                  <Link
                    href={`/dashboard/doctor/patient/${apt.patientId}`}
                    className="btn btn-outline text-xs px-3 py-1.5"
                  >
                    Open Chart
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Telehealth Session Modal */}
      {telehealthApt && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-border rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-wider">
                <i className="fa-solid fa-video" aria-hidden="true"></i>
                Encrypted Telehealth Room
              </span>
              <button
                type="button"
                onClick={() => setTelehealthApt(null)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-ink-3 flex items-center justify-center"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
            <div className="py-5">
              <p className="text-lg font-bold text-ink">
                {telehealthApt.patientName}
              </p>
              <p className="text-xs text-ink-3 mt-1">
                {telehealthApt.visitReason}
                {telehealthApt.notes ? ` — ${telehealthApt.notes}` : ""}
              </p>
              <div className="mt-4 p-3.5 rounded-xl bg-sky-50 border border-sky-100 text-xs text-ink-2 space-y-1">
                <p>
                  <strong>Room ID:</strong> {telehealthApt.referenceCode}
                </p>
                <p>
                  <strong>Patient Phone:</strong>{" "}
                  <span dir="ltr">{telehealthApt.phone}</span>
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setTelehealthApt(null)}
                className="btn btn-outline text-xs"
              >
                Close
              </button>
              <Link
                href={`/dashboard/doctor/patient/${telehealthApt.patientId}`}
                onClick={() => setTelehealthApt(null)}
                className="btn btn-primary text-xs"
              >
                Open Chart Alongside Call
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
