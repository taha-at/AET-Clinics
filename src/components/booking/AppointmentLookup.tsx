"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { booking as b, t } from "@/lib/i18n";

interface LookedUpAppointment {
  id: string;
  referenceCode: string;
  doctorId: string;
  patientName: string;
  phone: string;
  specialty: string;
  format: "IN_PERSON" | "VIRTUAL";
  visitReason: string;
  dateStr: string;
  timeSlot: "morning" | "afternoon" | "evening";
  timeLabel: string;
  status: "AWAITING_CHECKIN" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  doctor: {
    id: string;
    nameEn: string;
    nameAr: string;
    specialty: string;
  };
  review?: {
    id: string;
    rating: number;
    comment: string;
  } | null;
}

const STATUS_BADGE: Record<LookedUpAppointment["status"], string> = {
  AWAITING_CHECKIN: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  COMPLETED: "bg-sky-100 text-sky-800",
  CANCELLED: "bg-slate-200 text-slate-600",
};

export default function AppointmentLookup({
  initialRef = "",
}: {
  initialRef?: string;
}) {
  const { locale, isAr } = useLocale();
  const [refCode, setRefCode] = useState(initialRef);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [appointment, setAppointment] = useState<LookedUpAppointment | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Reschedule state
  const [rescheduling, setRescheduling] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [newSlot, setNewSlot] = useState<"morning" | "afternoon" | "evening">(
    "morning",
  );

  // Verified rating state
  const [ratingOpen, setRatingOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setActionMsg(null);
    setLoading(true);
    try {
      const res = await fetch(
        `/api/appointments/lookup?ref=${encodeURIComponent(refCode.trim())}&phone=${encodeURIComponent(phone.trim())}`,
      );
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        appointment?: LookedUpAppointment;
      };
      if (!res.ok || !data.ok || !data.appointment) {
        setAppointment(null);
        setErrorMsg(
          data.error ??
            (isAr
              ? "لم يتم العثور على موعد مطابق."
              : "No matching appointment found."),
        );
        return;
      }
      setAppointment(data.appointment);
      setNewDate(
        data.appointment.dateStr === "Earliest available"
          ? ""
          : data.appointment.dateStr,
      );
      setNewSlot(data.appointment.timeSlot);
    } catch {
      setErrorMsg(
        isAr ? "حدث خطأ في الاتصال بالخادم." : "Network error while looking up.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReschedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment) return;
    setActionMsg(null);
    const res = await fetch(`/api/appointments/${appointment.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referenceCode: appointment.referenceCode,
        phone: appointment.phone,
        dateStr: newDate || appointment.dateStr,
        timeSlot: newSlot,
        status: "AWAITING_CHECKIN",
      }),
    });
    const data = (await res.json()) as {
      ok: boolean;
      appointment?: LookedUpAppointment;
    };
    if (res.ok && data.ok && data.appointment) {
      setAppointment({ ...appointment, ...data.appointment });
      setRescheduling(false);
      setActionMsg(
        isAr
          ? "تم تحديث موعدك بنجاح."
          : "Your appointment schedule has been updated.",
      );
    }
  };

  const handleCancel = async () => {
    if (!appointment) return;
    const res = await fetch(`/api/appointments/${appointment.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        referenceCode: appointment.referenceCode,
        phone: appointment.phone,
        status: "CANCELLED",
      }),
    });
    const data = (await res.json()) as {
      ok: boolean;
      appointment?: LookedUpAppointment;
    };
    if (res.ok && data.ok && data.appointment) {
      setAppointment({ ...appointment, ...data.appointment });
      setActionMsg(
        isAr ? "تم إلغاء الموعد." : "Appointment has been cancelled.",
      );
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment || comment.trim().length < 8) return;
    setSubmittingReview(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: appointment.doctorId,
          rating,
          communicationRating: rating,
          punctualityRating: rating,
          environmentRating: rating,
          patientName: appointment.patientName,
          isAnonymous,
          visitType: appointment.format,
          referenceCode: appointment.referenceCode,
          comment,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        review?: { id: string; rating: number; comment: string };
      };
      if (res.ok && data.ok && data.review) {
        setAppointment({ ...appointment, review: data.review });
        setRatingOpen(false);
        setActionMsg(
          isAr
            ? "شكرًا لتقييمك! تم حفظه كزيارة موثّقة."
            : "Thank you! Your Verified Visit rating is now live.",
        );
      } else if (data.error) {
        setErrorMsg(data.error);
      }
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="bg-bg-secondary border border-border rounded-2xl p-6 sm:p-10 shadow-sm flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-ink">
          {isAr
            ? "متابعة أو تعديل أو تقييم موعدك"
            : "Manage or Rate Your Appointment"}
        </h2>
        <p className="text-xs sm:text-sm text-ink-3 mt-1">
          {isAr
            ? "أدخل رقم مرجع الحجز ورقم الهاتف المسجل لعرض حالة الموعد أو تعديله أو تقييم الزيارة. (مثال تجريبي: AET-104212 مع الهاتف 555 4321)"
            : "Enter your booking reference and phone number to check status, reschedule, cancel, or submit a verified visit rating."}
        </p>
      </div>

      <form
        onSubmit={handleLookup}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-ink-2">
            {isAr ? "رقم مرجع الحجز" : "Booking Reference"}
          </label>
          <input
            required
            dir="ltr"
            value={refCode}
            onChange={(e) => setRefCode(e.target.value)}
            placeholder="AET-104210"
            className="px-4 py-3 border border-border rounded-xl bg-white text-sm font-mono"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-ink-2">
            {isAr ? "رقم الهاتف" : "Phone Number"}
          </label>
          <input
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+20 100 123 4567"
            className="px-4 py-3 border border-border rounded-xl bg-white text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full justify-center py-3"
        >
          {loading
            ? isAr
              ? "جارِ البحث..."
              : "Searching..."
            : isAr
              ? "بحث عن الموعد"
              : "Find Appointment"}
        </button>
      </form>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">
          {errorMsg}
        </div>
      )}

      {actionMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
          {actionMsg}
        </div>
      )}

      {appointment && (
        <div className="border border-border rounded-2xl p-5 sm:p-6 bg-slate-50/60 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-accent">
                {appointment.referenceCode}
              </span>
              <h3 className="text-lg font-bold text-ink mt-0.5">
                {isAr ? appointment.doctor.nameAr : appointment.doctor.nameEn}
              </h3>
              <p className="text-xs text-ink-3">
                {appointment.patientName} · {appointment.visitReason}
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                STATUS_BADGE[appointment.status]
              }`}
            >
              {appointment.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div className="p-3 rounded-xl bg-white border border-border">
              <p className="text-ink-3 text-xs">{t(b.date, locale)}</p>
              <p className="font-semibold text-ink mt-0.5">
                {appointment.dateStr}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white border border-border">
              <p className="text-ink-3 text-xs">{t(b.time, locale)}</p>
              <p className="font-semibold text-ink mt-0.5">
                {appointment.timeLabel}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white border border-border">
              <p className="text-ink-3 text-xs">{t(b.format, locale)}</p>
              <p className="font-semibold text-ink mt-0.5">
                {appointment.format === "VIRTUAL"
                  ? t(b.virtual, locale)
                  : t(b.inPerson, locale)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {appointment.status !== "CANCELLED" &&
              appointment.status !== "COMPLETED" && (
                <>
                  <button
                    type="button"
                    onClick={() => setRescheduling((prev) => !prev)}
                    className="btn btn-outline text-xs"
                  >
                    <i className="fa-regular fa-calendar" aria-hidden="true"></i>
                    {isAr ? "تغيير الموعد" : "Reschedule"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-outline text-xs text-red-600 border-red-200 hover:border-red-400"
                  >
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    {isAr ? "إلغاء الموعد" : "Cancel"}
                  </button>
                </>
              )}

            {!appointment.review ? (
              <button
                type="button"
                onClick={() => setRatingOpen((prev) => !prev)}
                className="btn btn-primary text-xs"
              >
                <i className="fa-regular fa-star" aria-hidden="true"></i>
                {isAr ? "تقييم هذه الزيارة" : "Rate This Visit"}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                <i className="fa-solid fa-star text-amber-400" aria-hidden="true"></i>
                {isAr
                  ? `تم التقييم: ${appointment.review.rating}/5`
                  : `Rated ${appointment.review.rating}/5`}
              </span>
            )}
          </div>

          {rescheduling && (
            <form
              onSubmit={handleReschedule}
              className="p-4 rounded-2xl bg-white border border-border grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
            >
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-ink-2">
                  {isAr ? "التاريخ الجديد" : "New Date"}
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="px-3 py-2 border border-border rounded-xl text-xs"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-ink-2">
                  {isAr ? "الفترة" : "Time Slot"}
                </label>
                <select
                  value={newSlot}
                  onChange={(e) =>
                    setNewSlot(
                      e.target.value as "morning" | "afternoon" | "evening",
                    )
                  }
                  className="px-3 py-2 border border-border rounded-xl text-xs bg-white"
                >
                  <option value="morning">{t(b.morning, locale)}</option>
                  <option value="afternoon">{t(b.afternoon, locale)}</option>
                  <option value="evening">{t(b.evening, locale)}</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary text-xs py-2">
                {isAr ? "حفظ الموعد الجديد" : "Save New Time"}
              </button>
            </form>
          )}

          {ratingOpen && !appointment.review && (
            <form
              onSubmit={handleSubmitReview}
              className="p-5 rounded-2xl bg-white border border-border flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">
                  {isAr ? "ما تقييمك للزيارة؟" : "Rate Your Verified Visit"}
                </span>
                <div className="inline-flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-xl p-0.5 cursor-pointer"
                      aria-label={`${star} stars`}
                    >
                      <i
                        className={`fa-solid fa-star ${
                          star <= rating ? "text-amber-400" : "text-slate-200"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-ink-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                />
                <span>
                  {isAr
                    ? "إخفاء اسمي ونشر التقييم كمريض موثّق"
                    : "Post anonymously as Verified Patient"}
                </span>
              </label>

              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  isAr
                    ? "شارك تجربتك مع الدكتور وفريق العيادة..."
                    : "Share how your consultation went..."
                }
                className="px-3.5 py-2.5 border border-border rounded-xl text-sm resize-y"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRatingOpen(false)}
                  className="btn btn-outline text-xs"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="btn btn-primary text-xs"
                >
                  {submittingReview
                    ? isAr
                      ? "جارِ النشر..."
                      : "Submitting..."
                    : isAr
                      ? "إرسال التقييم"
                      : "Submit Verified Review"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

