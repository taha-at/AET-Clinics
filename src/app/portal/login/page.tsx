"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setPortalDoctor, type DoctorId } from "@/lib/portal-doctor";

export default function PortalLoginPage() {
  const router = useRouter();
  const [doctorId, setDoctorId] = useState<DoctorId>("ahmed");
  const [passcode, setPasscode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorId, passcode }),
      });

      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Invalid passcode.");
        return;
      }

      setPortalDoctor(doctorId);
      router.push("/dashboard/doctor");
      router.refresh();
    } catch {
      setErrorMsg("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-bg-secondary border border-border rounded-3xl p-7 sm:p-9 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-accent border border-sky-100 flex items-center justify-center text-xl mx-auto mb-3">
            <i className="fa-solid fa-user-shield" aria-hidden="true"></i>
          </div>
          <span className="eyebrow">AET Clinics</span>
          <h1 className="text-2xl font-serif font-bold text-ink">
            Physician Portal Sign In
          </h1>
          <p className="text-xs sm:text-sm text-ink-3 mt-1.5">
            Select your department and enter the clinic passcode to access patient charts, schedules, and reviews.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-3">
              Consultant Profile
            </span>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => setDoctorId("ahmed")}
                className={`p-3.5 rounded-2xl border text-start flex items-center gap-3 transition-all cursor-pointer ${
                  doctorId === "ahmed"
                    ? "border-accent bg-sky-50/70 ring-2 ring-accent/15"
                    : "border-border bg-white hover:border-slate-300"
                }`}
              >
                <span className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
                  AN
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">
                    Dr. Ahmed Nageeb Taha
                  </p>
                  <p className="text-xs text-ink-3">Neurosurgery &amp; Spine</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDoctorId("ebrahim")}
                className={`p-3.5 rounded-2xl border text-start flex items-center gap-3 transition-all cursor-pointer ${
                  doctorId === "ebrahim"
                    ? "border-accent bg-sky-50/70 ring-2 ring-accent/15"
                    : "border-border bg-white hover:border-slate-300"
                }`}
              >
                <span className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
                  ET
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">Dr. Ebrahim Taha</p>
                  <p className="text-xs text-ink-3">
                    Psychiatry &amp; Mental Health
                  </p>
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="portal-passcode"
              className="text-xs font-semibold text-ink-2"
            >
              Clinic Passcode
            </label>
            <input
              id="portal-passcode"
              type="password"
              required
              autoComplete="current-password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter clinic passcode"
              className="px-4 py-3 border border-border rounded-xl bg-white text-sm"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold"
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full justify-center"
          >
            {submitting ? "Verifying..." : "Sign In to Portal"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-border text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-accent hover:underline"
          >
            ← Return to Public Clinic Site
          </Link>
        </div>
      </div>
    </main>
  );
}

