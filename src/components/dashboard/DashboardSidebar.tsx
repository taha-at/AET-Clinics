"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  setPortalDoctor,
  usePortalDoctor,
  type DoctorId,
} from "@/lib/portal-doctor";

const navItems = [
  { href: "/dashboard/doctor", label: "Daily Schedule", icon: "fa-solid fa-calendar-day" },
  { href: "/dashboard/doctor/patients", label: "Patient Directory", icon: "fa-solid fa-users" },
  { href: "/dashboard/doctor/records", label: "Medical Records", icon: "fa-solid fa-file-medical" },
  { href: "/dashboard/doctor/reviews", label: "Reviews & Inquiries", icon: "fa-solid fa-star" },
];

const DOCTOR_META: Record<
  DoctorId,
  { initials: string; name: string; role: string }
> = {
  ahmed: {
    initials: "AN",
    name: "Dr. Ahmed Nageeb",
    role: "Consultant Neurosurgeon",
  },
  ebrahim: {
    initials: "ET",
    name: "Dr. Ebrahim Taha",
    role: "Consultant Psychiatrist",
  },
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const activeDoctor = usePortalDoctor();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pendingBookings, setPendingBookings] = useState(0);
  const [newInquiries, setNewInquiries] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function loadBadges() {
      try {
        const [aptRes, inqRes] = await Promise.all([
          fetch(`/api/appointments?doctorId=${activeDoctor}&status=AWAITING_CHECKIN`),
          fetch(`/api/inquiries?doctorId=${activeDoctor}`),
        ]);
        if (!cancelled && aptRes.ok) {
          const aptData = (await aptRes.json()) as {
            appointments?: unknown[];
          };
          setPendingBookings(aptData.appointments?.length ?? 0);
        }
        if (!cancelled && inqRes.ok) {
          const inqData = (await inqRes.json()) as {
            inquiries?: { status: string }[];
          };
          setNewInquiries(
            inqData.inquiries?.filter((i) => i.status === "NEW").length ?? 0,
          );
        }
      } catch {
        // ignore badge fetch errors
      }
    }
    void loadBadges();
    return () => {
      cancelled = true;
    };
  }, [activeDoctor, pathname]);

  const activeProfile = DOCTOR_META[activeDoctor];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white p-5 sm:p-6 flex flex-col md:min-h-screen border-r border-slate-800 no-print">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/"
            className="text-2xl font-serif font-bold text-sky-400 hover:text-sky-300 transition-colors"
          >
            AET Clinics
          </Link>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">
            Clinical Portal
          </p>
        </div>
        <button
          type="button"
          className="md:hidden text-slate-300 hover:text-white text-xl p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle dashboard menu"
        >
          <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </div>

      {/* Department / Physician Switcher */}
      <div className={`mt-6 ${mobileOpen ? "block" : "hidden md:block"}`}>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
          Active Department
        </p>
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-800/80 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setPortalDoctor("ahmed")}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeDoctor === "ahmed"
                ? "bg-sky-600 text-white shadow-xs"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Neurosurgery
          </button>
          <button
            type="button"
            onClick={() => setPortalDoctor("ebrahim")}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
              activeDoctor === "ebrahim"
                ? "bg-sky-600 text-white shadow-xs"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Psychiatry
          </button>
        </div>
      </div>

      <nav
        className={`flex-col gap-1.5 mt-6 flex-1 ${
          mobileOpen ? "flex" : "hidden md:flex"
        }`}
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const badge =
            item.href === "/dashboard/doctor"
              ? pendingBookings
              : item.href === "/dashboard/doctor/reviews"
                ? newInquiries
                : 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-sky-600 text-white shadow-md shadow-sky-900/40"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <i className={`${item.icon} text-base w-5`} aria-hidden="true"></i>
                {item.label}
              </span>
              {badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div
        className={`mt-auto border-t border-slate-800 pt-5 ${
          mobileOpen ? "block" : "hidden md:block"
        }`}
      >
        <div className="flex items-center gap-3 mb-4 p-2 bg-slate-800/50 rounded-xl border border-slate-800">
          <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            {activeProfile.initials}
          </div>
          <div className="overflow-hidden">
            <p className="font-semibold text-xs sm:text-sm text-white truncate">
              {activeProfile.name}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {activeProfile.role}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 px-2">
          <Link
            href="/"
            className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-2 py-1 transition-colors"
          >
            <i className="fa-solid fa-house" aria-hidden="true"></i>
            Public Site
          </Link>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              router.push("/portal/login");
              router.refresh();
            }}
            className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 py-1 transition-colors cursor-pointer"
          >
            <i
              className="fa-solid fa-arrow-right-from-bracket"
              aria-hidden="true"
            ></i>
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
