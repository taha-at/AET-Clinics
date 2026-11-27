"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { contact, specialties } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { booking as b, specialtiesI18n, t } from "@/lib/i18n";

type VisitReason = "first-visit" | "follow-up" | "mri-review" | "family-guidance";
const VISIT_REASONS: VisitReason[] = [
  "first-visit",
  "follow-up",
  "mri-review",
  "family-guidance",
];

type TimeSlotKey = "morning" | "afternoon" | "evening";

interface SlotAvailability {
  booked: number;
  capacity: number;
  available: number;
}

interface AvailabilityMap {
  morning: SlotAvailability;
  afternoon: SlotAvailability;
  evening: SlotAvailability;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildIcsContent(params: {
  referenceCode: string;
  consultant: string;
  specialtyLabel: string;
  formatLabel: string;
  dateStr: string;
  timeSlot: TimeSlotKey;
  location: string;
}): string {
  const baseDate = params.dateStr || getTodayIsoDate();
  const compactDate = baseDate.replace(/-/g, "");
  const startHour =
    params.timeSlot === "morning" ? "10" : params.timeSlot === "afternoon" ? "13" : "17";
  const endHour =
    params.timeSlot === "morning" ? "11" : params.timeSlot === "afternoon" ? "14" : "18";

  const dtStart = `${compactDate}T${startHour}0000`;
  const dtEnd = `${compactDate}T${endHour}0000`;
  const uid = `${params.referenceCode}@aetclinics.com`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AET Clinics//Appointment//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTART;TZID=Africa/Cairo:${dtStart}`,
    `DTEND;TZID=Africa/Cairo:${dtEnd}`,
    `SUMMARY:AET Clinics — ${params.specialtyLabel} (${params.consultant})`,
    `DESCRIPTION:Booking Ref: ${params.referenceCode}\\nFormat: ${params.formatLabel}`,
    `LOCATION:${params.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export default function BookingForm({
  onSwitchToManage,
}: {
  onSwitchToManage?: (prefillRef?: string) => void;
}) {
  const { locale, isAr } = useLocale();
  const searchParams = useSearchParams();

  const initialSpecialty = searchParams.get("specialty");
  const defaultSpecialty =
    initialSpecialty && specialties.some((s) => s.slug === initialSpecialty)
      ? initialSpecialty
      : specialties[0].slug;

  const initialType = searchParams.get("type");
  const defaultType: "in-person" | "virtual" =
    initialType === "virtual" ? "virtual" : "in-person";

  const initialReason = searchParams.get("reason") as VisitReason | null;
  const defaultReason: VisitReason =
    initialReason && VISIT_REASONS.includes(initialReason)
      ? initialReason
      : "first-visit";

  const initialNotes = searchParams.get("notes") ?? "";

  const [specialty, setSpecialty] = useState(defaultSpecialty);
  const [appointmentType, setAppointmentType] = useState<"in-person" | "virtual">(
    defaultType,
  );
  const [visitReason, setVisitReason] = useState<VisitReason>(defaultReason);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState<TimeSlotKey>("morning");
  const [notes, setNotes] = useState(initialNotes);
  const [availability, setAvailability] = useState<AvailabilityMap | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState("");
  const [copiedRef, setCopiedRef] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function checkAvailability() {
      if (!date) {
        setAvailability(null);
        return;
      }
      try {
        const res = await fetch(
          `/api/appointments/availability?specialty=${encodeURIComponent(specialty)}&date=${encodeURIComponent(date)}`,
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          ok: boolean;
          slots?: AvailabilityMap;
        };
        if (!cancelled && data.ok && data.slots) {
          setAvailability(data.slots);
        }
      } catch {
        // ignore network hiccup
      }
    }
    void checkAvailability();
    return () => {
      cancelled = true;
    };
  }, [specialty, date]);

  const selectedSpecialtyObj = specialties.find((s) => s.slug === specialty);
  const selectedI18n =
    specialty in specialtiesI18n
      ? specialtiesI18n[specialty as keyof typeof specialtiesI18n]
      : null;
  const specialtyLabel =
    (selectedI18n ? t(selectedI18n.name, locale) : selectedSpecialtyObj?.name) ??
    specialty;
  const reasonLabel = t(b.reasons[visitReason], locale);
  const consultantLabel =
    specialty === "psychiatry"
      ? isAr
        ? "د. إبراهيم طه"
        : "Dr. Ebrahim Taha"
      : isAr
        ? "د. أحمد نجيب طه"
        : "Dr. Ahmed Nageeb Taha";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const phoneDigits = phone.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setErrorMsg(
        isAr
          ? "يرجى كتابة الاسم الكامل بشكل صحيح."
          : "Please enter your full name.",
      );
      return;
    }
    if (phoneDigits.length < 8) {
      setErrorMsg(
        isAr
          ? "يرجى إدخال رقم هاتف أو واتساب صحيح (٨ أرقام على الأقل)."
          : "Please enter a valid phone or WhatsApp number (at least 8 digits).",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialty,
          appointmentType,
          visitReason: reasonLabel,
          name: trimmedName,
          phone: phone.trim(),
          email: email.trim(),
          date,
          timeSlot,
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        referenceCode?: string;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.referenceCode) {
        setErrorMsg(
          data.error ??
            (isAr
              ? "تعذر حفظ الحجز، يرجى المحاولة مرة أخرى."
              : "Could not submit booking. Please check your details."),
        );
        return;
      }

      setReferenceCode(data.referenceCode);
      setIsSubmitted(true);
    } catch {
      setErrorMsg(
        isAr
          ? "تعذر الاتصال بالخادم، يرجى المحاولة مرة أخرى."
          : "Network error while saving your appointment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(referenceCode);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // ignore clipboard permissions
    }
  };

  const handleDownloadIcs = () => {
    const ics = buildIcsContent({
      referenceCode,
      consultant: consultantLabel,
      specialtyLabel,
      formatLabel:
        appointmentType === "in-person" ? t(b.inPerson, locale) : t(b.virtual, locale),
      dateStr: date,
      timeSlot,
      location:
        appointmentType === "virtual"
          ? "Online Encrypted Telehealth — AET Clinics"
          : "AET Clinics, Sheikh Zayed City, Giza, Egypt",
    });
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aet-appointment-${referenceCode.toLowerCase()}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isSubmitted) {
    const timeLabel =
      timeSlot === "morning"
        ? t(b.morning, locale)
        : timeSlot === "afternoon"
          ? t(b.afternoon, locale)
          : t(b.evening, locale);

    const formatLabel =
      appointmentType === "in-person" ? t(b.inPerson, locale) : t(b.virtual, locale);

    const whatsappText = isAr
      ? `مرحبًا عيادات AET، أود تأكيد طلب الموعد الخاص بي:\n\n` +
        `رقم المرجع: ${referenceCode}\n` +
        `الاسم: ${name}\n` +
        `التخصص: ${specialtyLabel} (${consultantLabel})\n` +
        `سبب الزيارة: ${reasonLabel}\n` +
        `الصيغة: ${formatLabel}\n` +
        `التاريخ: ${date || t(b.earliestAvailable, locale)}\n` +
        `الفترة: ${timeLabel}\n` +
        (notes ? `ملاحظات: ${notes}\n` : "")
      : `Hello AET Clinics, I would like to confirm my appointment request:\n\n` +
        `Reference: ${referenceCode}\n` +
        `Name: ${name}\n` +
        `Specialty: ${specialtyLabel} (${consultantLabel})\n` +
        `Purpose: ${reasonLabel}\n` +
        `Type: ${formatLabel}\n` +
        `Date: ${date || "Earliest available"}\n` +
        `Time Slot: ${timeLabel}\n` +
        (notes ? `Notes: ${notes}\n` : "");

    const whatsappMessage = encodeURIComponent(whatsappText);

    return (
      <div className="bg-bg-secondary border border-border rounded-2xl p-8 sm:p-12 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-6">
          <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-ink mb-3">
          {t(b.successTitle, locale)}
        </h2>
        <p className="text-ink-3 max-w-lg mx-auto mb-6 text-base sm:text-lg leading-relaxed">
          {t(b.successMsg1, locale)} <strong className="text-ink">{name}</strong>
          {t(b.successMsg2, locale)}{" "}
          <strong className="text-ink" dir="ltr">
            {phone}
          </strong>
          .
        </p>

        {/* Reference Code Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-100 border border-border mb-6">
          <span className="text-xs font-semibold text-ink-3">
            {isAr ? "رقم المرجع (احفظه للمتابعة أو التقييم):" : "Booking Ref:"}
          </span>
          <span className="text-sm font-mono font-bold text-ink" dir="ltr">
            {referenceCode}
          </span>
          <button
            type="button"
            onClick={handleCopyRef}
            className="text-xs font-semibold text-accent hover:underline cursor-pointer"
          >
            {copiedRef ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ" : "Copy"}
          </button>
        </div>

        <div className="p-4 bg-sky-50 rounded-xl max-w-md mx-auto mb-8 border border-sky-100 text-sm flex flex-col gap-2">
          <div className="flex justify-between items-center text-ink-2">
            <span className="text-ink-3">{t(b.specialty, locale)}</span>
            <span className="font-semibold text-ink">{specialtyLabel}</span>
          </div>
          <div className="flex justify-between items-center text-ink-2">
            <span className="text-ink-3">{t(b.visitReasonLabel, locale)}:</span>
            <span className="font-semibold text-ink">{reasonLabel}</span>
          </div>
          <div className="flex justify-between items-center text-ink-2">
            <span className="text-ink-3">{t(b.format, locale)}</span>
            <span className="font-semibold text-ink">{formatLabel}</span>
          </div>
          <div className="flex justify-between items-center text-ink-2">
            <span className="text-ink-3">{t(b.date, locale)}</span>
            <span className="font-semibold text-ink">
              {date || t(b.earliestAvailable, locale)}
            </span>
          </div>
          <div className="flex justify-between items-center text-ink-2">
            <span className="text-ink-3">{t(b.time, locale)}</span>
            <span className="font-semibold text-ink">{timeLabel}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center flex-wrap">
          <a
            href={`${
              specialty === "psychiatry"
                ? contact.whatsappEbrahim
                : contact.whatsappAhmed
            }?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true"></i>{" "}
            {t(b.confirmWhatsApp, locale)}
          </a>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="btn btn-outline"
          >
            <i className="fa-regular fa-calendar-plus" aria-hidden="true"></i>
            {isAr ? "إضافة للتقويم (.ics)" : "Add to Calendar"}
          </button>
          {onSwitchToManage && (
            <button
              type="button"
              onClick={() => onSwitchToManage(referenceCode)}
              className="btn btn-outline"
            >
              <i className="fa-solid fa-sliders" aria-hidden="true"></i>
              {isAr ? "إدارة أو تقييم الحجز" : "Manage / Rate Visit"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="btn btn-outline"
          >
            {isAr ? "حجز موعد آخر" : "Book Another"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-secondary border border-border rounded-2xl p-6 sm:p-10 shadow-sm">
      <form onSubmit={handleSubmit} className="flex flex-col gap-7">
        {/* Specialty Selection */}
        <div className="flex flex-col gap-3">
          <span className="font-semibold text-ink text-base">
            {t(b.step1, locale)}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specialties.map((item) => {
              const isSelected = specialty === item.slug;
              const itemI18n =
                item.slug in specialtiesI18n
                  ? specialtiesI18n[item.slug as keyof typeof specialtiesI18n]
                  : null;
              const nameText = itemI18n ? t(itemI18n.name, locale) : item.name;
              const descText = itemI18n
                ? t(itemI18n.summary, locale)
                : item.summary;

              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSpecialty(item.slug)}
                  className={`p-4 rounded-xl border text-left rtl:text-right transition-all flex flex-col gap-2 cursor-pointer ${
                    isSelected
                      ? "border-accent bg-sky-50/50 shadow-sm ring-2 ring-accent/20"
                      : "border-border hover:border-slate-400 bg-white"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                      isSelected
                        ? "bg-accent text-white"
                        : "bg-slate-100 text-ink-2"
                    }`}
                  >
                    <i className={item.icon} aria-hidden="true"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm sm:text-base">
                      {nameText}
                    </p>
                    <p className="text-xs text-ink-3 line-clamp-2 mt-0.5">
                      {descText}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Appointment Format */}
        <div className="flex flex-col gap-3">
          <span className="font-semibold text-ink text-base">
            {t(b.step2, locale)}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label
              className={`flex items-start gap-3 border p-4 rounded-xl cursor-pointer transition-all ${
                appointmentType === "in-person"
                  ? "border-accent bg-sky-50/50 shadow-sm ring-2 ring-accent/20"
                  : "border-border hover:border-slate-400 bg-white"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="in-person"
                checked={appointmentType === "in-person"}
                onChange={() => setAppointmentType("in-person")}
                className="mt-1 text-accent focus:ring-accent"
              />
              <div>
                <p className="font-semibold text-ink">{t(b.inPerson, locale)}</p>
                <p className="text-xs text-ink-3 mt-0.5">
                  {t(b.inPersonDesc, locale)}
                </p>
              </div>
            </label>

            <label
              className={`flex items-start gap-3 border p-4 rounded-xl cursor-pointer transition-all ${
                appointmentType === "virtual"
                  ? "border-accent bg-sky-50/50 shadow-sm ring-2 ring-accent/20"
                  : "border-border hover:border-slate-400 bg-white"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="virtual"
                checked={appointmentType === "virtual"}
                onChange={() => setAppointmentType("virtual")}
                className="mt-1 text-accent focus:ring-accent"
              />
              <div>
                <p className="font-semibold text-ink">{t(b.virtual, locale)}</p>
                <p className="text-xs text-ink-3 mt-0.5">
                  {t(b.virtualDesc, locale)}
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Visit Reason */}
        <div className="flex flex-col gap-3">
          <span className="font-semibold text-ink text-sm">
            {t(b.visitReasonLabel, locale)}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {VISIT_REASONS.map((reason) => {
              const active = visitReason === reason;
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setVisitReason(reason)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-accent text-white border-accent shadow-xs"
                      : "bg-white text-ink-2 border-border hover:border-slate-400"
                  }`}
                >
                  {t(b.reasons[reason], locale)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date & Live Slot Availability */}
        <div className="flex flex-col gap-3">
          <span className="font-semibold text-ink text-base">
            {t(b.step3, locale)}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="appointment-date"
                className="font-semibold text-ink text-sm"
              >
                {t(b.preferredDate, locale)}
              </label>
              <input
                type="date"
                id="appointment-date"
                min={getTodayIsoDate()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-4 py-3 border border-border rounded-xl bg-white text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-semibold text-ink text-sm">
                {t(b.time, locale)}
              </span>
              <div className="grid grid-cols-1 gap-2">
                {(["morning", "afternoon", "evening"] as const).map((slotKey) => {
                  const slotInfo = availability?.[slotKey];
                  const isFull = slotInfo ? slotInfo.available === 0 : false;
                  const isSelected = timeSlot === slotKey;
                  const label = t(b[slotKey], locale);
                  return (
                    <button
                      key={slotKey}
                      type="button"
                      disabled={isFull}
                      onClick={() => setTimeSlot(slotKey)}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isSelected
                          ? "border-accent bg-sky-50/70 text-ink font-semibold ring-2 ring-accent/15"
                          : "border-border bg-white text-ink-2 hover:border-slate-300"
                      }`}
                    >
                      <span>{label}</span>
                      {slotInfo ? (
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            isFull
                              ? "bg-red-50 text-red-600"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {isFull
                            ? isAr
                              ? "مكتمل"
                              : "Full"
                            : isAr
                              ? `${slotInfo.available} متاح`
                              : `${slotInfo.available} open`}
                        </span>
                      ) : (
                        <span className="text-[11px] text-ink-3">
                          {isAr ? "متاح" : "Available"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Patient Contact Details */}
        <div className="flex flex-col gap-4 pt-4 border-t border-border">
          <h3 className="font-semibold text-ink text-base">{t(b.step4, locale)}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="patient-name"
                className="text-sm font-medium text-ink-2"
              >
                {t(b.fullName, locale)} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="patient-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? "مثال: طارق منصور" : "e.g. Tarek Mansour"}
                className="px-4 py-3 border border-border rounded-xl bg-white text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="patient-phone"
                className="text-sm font-medium text-ink-2"
              >
                {t(b.phone, locale)} <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="patient-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                dir="ltr"
                className="px-4 py-3 border border-border rounded-xl bg-white text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm text-left rtl:text-right"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="patient-email"
              className="text-sm font-medium text-ink-2"
            >
              {t(b.email, locale)}
            </label>
            <input
              type="email"
              id="patient-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              dir="ltr"
              className="px-4 py-3 border border-border rounded-xl bg-white text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm text-left rtl:text-right"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="patient-notes"
              className="text-sm font-medium text-ink-2"
            >
              {t(b.step5, locale)}
            </label>
            <textarea
              id="patient-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t(b.notes, locale)}
              className="px-4 py-3 border border-border rounded-xl bg-white text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-y text-sm"
            />
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center gap-2"
          >
            <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary btn-large w-full justify-center text-center font-semibold"
          >
            {isSubmitting ? (
              <>
                <i
                  className="fa-solid fa-spinner fa-spin"
                  aria-hidden="true"
                ></i>
                {t(b.submitting, locale)}
              </>
            ) : (
              <>
                {t(b.submit, locale)}
                <i
                  className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                  aria-hidden="true"
                ></i>
              </>
            )}
          </button>
          <p className="text-xs text-center text-ink-3 mt-3 flex items-center justify-center gap-1.5 flex-wrap">
            <i className="fa-solid fa-shield-halved text-accent" aria-hidden="true"></i>
            <span>
              {isAr
                ? "بياناتك مشفرة ومحمية بالكامل. للدعم العاجل اتصل بنا على "
                : "Confidential & protected intake. Need urgent support? Call "}
            </span>
            <a
              href={
                specialty === "psychiatry"
                  ? contact.phoneHrefEbrahim
                  : contact.phoneHrefAhmed
              }
              className="text-accent underline font-medium"
              dir="ltr"
            >
              {specialty === "psychiatry"
                ? contact.phoneDisplayEbrahim
                : contact.phoneDisplayAhmed}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
