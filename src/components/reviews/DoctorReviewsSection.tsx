"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";

export interface ReviewItem {
  id: string;
  doctorId: string;
  referenceCode: string | null;
  patientName: string;
  isAnonymous: boolean;
  rating: number;
  communicationRating: number;
  punctualityRating: number;
  environmentRating: number;
  visitType: string;
  comment: string;
  doctorReply: string | null;
  verified: boolean;
  helpfulCount: number;
  createdAt: string;
  doctor?: {
    id: string;
    nameEn: string;
    nameAr: string;
    specialty: string;
  };
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  communicationAvg: number;
  punctualityAvg: number;
  environmentAvg: number;
  distribution: Record<"1" | "2" | "3" | "4" | "5", number>;
}

interface DoctorReviewsSectionProps {
  doctorId: "ahmed" | "ebrahim" | "all";
  showForm?: boolean;
  limit?: number;
}

function StarRow({
  value,
  size = "text-sm",
}: {
  value: number;
  size?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-amber-400 ${size}`} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={`fa-solid fa-star ${
            star <= Math.round(value) ? "text-amber-400" : "text-slate-200"
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function InteractiveStars({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  compact?: boolean;
}) {
  const [hover, setHover] = useState(0);
  const display = hover || value;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-ink-2">{label}</span>
      <div className="inline-flex items-center gap-1" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            aria-label={`${star} stars`}
            aria-checked={value === star}
            role="radio"
            className={`cursor-pointer transition-transform hover:scale-110 ${
              compact ? "text-base p-0.5" : "text-xl p-1"
            }`}
          >
            <i
              className={`fa-solid fa-star ${
                star <= display ? "text-amber-400" : "text-slate-200"
              }`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function DoctorReviewsSection({
  doctorId,
  showForm = true,
  limit,
}: DoctorReviewsSectionProps) {
  const { isAr } = useLocale();
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [helpfulIds, setHelpfulIds] = useState<string[]>([]);

  // Review form state
  const [formOpen, setFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [commRating, setCommRating] = useState(5);
  const [punctRating, setPunctRating] = useState(5);
  const [envRating, setEnvRating] = useState(5);
  const [visitType, setVisitType] = useState<"IN_PERSON" | "VIRTUAL">("IN_PERSON");
  const [patientName, setPatientName] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(doctorId === "ebrahim");
  const [referenceCode, setReferenceCode] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (doctorId !== "all") params.set("doctorId", doctorId);
      if (limit) params.set("limit", String(limit));
      const res = await fetch(`/api/reviews?${params.toString()}`);
      if (!res.ok) return;
      const data = (await res.json()) as {
        ok: boolean;
        reviews: ReviewItem[];
        stats: ReviewStats;
      };
      if (data.ok) {
        setReviews(data.reviews);
        setStats(data.stats);
      }
    } finally {
      setLoading(false);
    }
  }, [doctorId, limit]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const handleHelpful = async (id: string) => {
    if (helpfulIds.includes(id)) return;
    setHelpfulIds((prev) => [...prev, id]);
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r,
      ),
    );
    await fetch(`/api/reviews/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "helpful" }),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (comment.trim().length < 8) {
      setFormError(
        isAr
          ? "يرجى كتابة تعليق لا يقل عن ٨ أحرف حول تجربتك."
          : "Please share at least a short sentence about your visit.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: doctorId === "all" ? "ahmed" : doctorId,
          rating,
          communicationRating: commRating,
          punctualityRating: punctRating,
          environmentRating: envRating,
          visitType,
          patientName,
          isAnonymous,
          referenceCode,
          comment,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        review?: ReviewItem;
      };
      if (!res.ok || !data.ok) {
        setFormError(data.error ?? "Unable to submit review.");
        return;
      }
      setComment("");
      setReferenceCode("");
      setFormSuccess(
        data.review?.verified
          ? isAr
            ? "شكرًا لك! تم نشر تقييمك كـ «زيارة موثّقة»."
            : "Thank you! Your review has been published with a Verified Visit badge."
          : isAr
            ? "شكرًا لك! تم نشر تقييمك بنجاح."
            : "Thank you! Your review has been published.",
      );
      setFormOpen(false);
      await loadReviews();
    } catch {
      setFormError(
        isAr ? "حدث خطأ أثناء الإرسال." : "Network error while submitting review.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="section bg-white border-t border-border">
      <div className="container max-w-5xl">
        <div className="section-header">
          <span className="eyebrow">
            {isAr ? "تقييمات وآراء المرضى" : "Verified Patient Ratings"}
          </span>
          <h2 className="section-title">
            {isAr ? (
              <>
                ثقة المرضى
                <br />
                <em>وتجارب الزيارة</em>
              </>
            ) : (
              <>
                Patient Ratings
                <br />
                <em>&amp; Clinical Feedback</em>
              </>
            )}
          </h2>
          <p className="section-description">
            {isAr
              ? "تقييمات حقيقية محفوظة في قاعدة بيانات العيادة مع خيار النشر بهوية مجهولة لحماية الخصوصية."
              : "Real patient ratings persisted in our clinic database, with optional Booking Reference verification and anonymous privacy mode."}
          </p>
        </div>

        {/* Summary Overview Bar */}
        <div className="bg-bg border border-border rounded-3xl p-6 sm:p-8 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 text-center lg:text-start flex flex-col items-center lg:items-start">
            <div className="text-4xl sm:text-5xl font-serif font-bold text-ink">
              {stats ? stats.averageRating.toFixed(1) : "5.0"}
              <span className="text-lg text-ink-3 font-sans font-normal">
                {" "}
                / 5.0
              </span>
            </div>
            <div className="mt-2">
              <StarRow value={stats?.averageRating ?? 5} size="text-base" />
            </div>
            <p className="text-xs sm:text-sm text-ink-3 mt-2">
              {isAr
                ? `بناءً على ${stats?.totalReviews ?? 0} تقييم`
                : `Based on ${stats?.totalReviews ?? 0} patient reviews`}
            </p>
            {showForm ? (
              <button
                type="button"
                onClick={() => setFormOpen((prev) => !prev)}
                className="btn btn-primary text-xs sm:text-sm mt-4"
              >
                <i className="fa-regular fa-star" aria-hidden="true"></i>
                {formOpen
                  ? isAr
                    ? "إغلاق نموذج التقييم"
                    : "Close Review Form"
                  : isAr
                    ? "أضف تقييمك"
                    : "Rate Your Visit"}
              </button>
            ) : (
              <div className="flex flex-wrap gap-2 mt-4 justify-center lg:justify-start">
                <Link
                  href="/neurosurgery#reviews"
                  className="btn btn-outline text-xs px-3.5 py-2"
                >
                  {isAr ? "تقييمات د. أحمد" : "Rate Dr. Ahmed"}
                </Link>
                <Link
                  href="/psychiatry#reviews"
                  className="btn btn-outline text-xs px-3.5 py-2"
                >
                  {isAr ? "تقييمات د. إبراهيم" : "Rate Dr. Ebrahim"}
                </Link>
              </div>
            )}
          </div>

          {/* 5-star breakdown */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {(["5", "4", "3", "2", "1"] as const).map((star) => {
              const count = stats?.distribution[star] ?? 0;
              const total = stats?.totalReviews || 1;
              const pct = Math.round((count / total) * 100);
              return (
                <div key={star} className="flex items-center gap-2.5 text-xs">
                  <span className="w-8 font-semibold text-ink-2 text-end">
                    {star}★
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-7 text-ink-3 tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>

          {/* Clinical Sub-ratings */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-2.5">
            {[
              {
                label: isAr ? "وضوح الشرح والتواصل" : "Communication & Clarity",
                val: stats?.communicationAvg ?? 5,
              },
              {
                label: isAr ? "الالتزام بالمواعيد" : "Punctuality & Wait Time",
                val: stats?.punctualityAvg ?? 5,
              },
              {
                label: isAr ? "الخصوصية وراحة العيادة" : "Privacy & Suite Comfort",
                val: stats?.environmentAvg ?? 5,
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-xl bg-white border border-border flex items-center justify-between gap-3"
              >
                <span className="text-xs font-medium text-ink-2">
                  {metric.label}
                </span>
                <span className="text-xs font-bold text-accent shrink-0">
                  {metric.val.toFixed(1)} / 5
                </span>
              </div>
            ))}
          </div>
        </div>

        {formSuccess && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2.5">
            <i className="fa-solid fa-circle-check text-emerald-600" aria-hidden="true"></i>
            <span>{formSuccess}</span>
          </div>
        )}

        {/* Interactive Review Form */}
        {showForm && formOpen && (
          <form
            onSubmit={handleSubmit}
            className="bg-bg-secondary border border-border rounded-3xl p-6 sm:p-8 mb-8 shadow-sm flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <h3 className="text-lg font-bold text-ink">
                  {isAr ? "شاركنا تقييم زيارتك" : "Share Your Experience"}
                </h3>
                <p className="text-xs text-ink-3">
                  {isAr
                    ? "أدخل رقم مرجع الحجز (اختياري) لإضافة شارة «زيارة موثّقة»."
                    : "Optional: include your AET booking reference code to verify your visit."}
                </p>
              </div>
              <InteractiveStars
                label={isAr ? "التقييم العام" : "Overall Rating"}
                value={rating}
                onChange={setRating}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-border/80">
              <InteractiveStars
                label={isAr ? "التواصل والشرح" : "Communication"}
                value={commRating}
                onChange={setCommRating}
                compact
              />
              <InteractiveStars
                label={isAr ? "الالتزام بالموعد" : "Punctuality"}
                value={punctRating}
                onChange={setPunctRating}
                compact
              />
              <InteractiveStars
                label={isAr ? "الراحة والخصوصية" : "Comfort & Privacy"}
                value={envRating}
                onChange={setEnvRating}
                compact
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-ink-2">
                  {isAr ? "الاسم (أو لقب مختصر)" : "Your Name"}
                </label>
                <input
                  type="text"
                  value={patientName}
                  disabled={isAnonymous}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={
                    isAnonymous
                      ? isAr
                        ? "مجهول الهوية"
                        : "Posted anonymously"
                      : isAr
                        ? "مثال: أحمد م."
                        : "e.g. Tarek M."
                  }
                  className="px-3.5 py-2.5 border border-border rounded-xl bg-white text-sm disabled:bg-slate-100 disabled:text-ink-3"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-ink-2">
                  {isAr ? "رقم مرجع الحجز (اختياري)" : "Booking Ref (Optional)"}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={referenceCode}
                  onChange={(e) => setReferenceCode(e.target.value)}
                  placeholder="AET-104210"
                  className="px-3.5 py-2.5 border border-border rounded-xl bg-white text-sm font-mono"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-ink-2">
                  {isAr ? "صيغة الزيارة" : "Visit Format"}
                </label>
                <select
                  value={visitType}
                  onChange={(e) =>
                    setVisitType(
                      e.target.value === "VIRTUAL" ? "VIRTUAL" : "IN_PERSON",
                    )
                  }
                  className="px-3.5 py-2.5 border border-border rounded-xl bg-white text-sm"
                >
                  <option value="IN_PERSON">
                    {isAr ? "زيارة للعيادة" : "In-Person Visit"}
                  </option>
                  <option value="VIRTUAL">
                    {isAr ? "استشارة أونلاين" : "Online Telehealth"}
                  </option>
                </select>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-ink-2 cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="rounded border-border text-accent"
              />
              <span>
                {isAr
                  ? "نشر التقييم بهوية مجهولة (للحفاظ على الخصوصية)"
                  : "Post anonymously as “Verified Patient” for privacy"}
              </span>
            </label>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-2">
                {isAr ? "تعليقك حول الزيارة *" : "Your Review *"}
              </label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  isAr
                    ? "كيف كانت تجربتك مع الاستشاري وفريق العيادة؟"
                    : "How was your consultation experience with the doctor and team?"
                }
                className="px-4 py-3 border border-border rounded-xl bg-white text-sm resize-y"
              />
            </div>

            {formError && (
              <p className="text-xs font-semibold text-red-600">{formError}</p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="btn btn-outline text-xs"
              >
                {isAr ? "إلغاء" : "Cancel"}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary text-xs"
              >
                {submitting
                  ? isAr
                    ? "جارِ الحفظ..."
                    : "Publishing..."
                  : isAr
                    ? "نشر التقييم"
                    : "Publish Rating"}
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-44 rounded-2xl bg-slate-100 animate-pulse border border-border"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((rev) => {
              const displayName = rev.isAnonymous
                ? isAr
                  ? "مريض موثّق (مجهول)"
                  : "Verified Patient"
                : rev.patientName;
              const isHelpfulClicked = helpfulIds.includes(rev.id);

              return (
                <article
                  key={rev.id}
                  className="bg-bg-secondary border border-border rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <StarRow value={rev.rating} size="text-xs" />
                      {rev.verified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                          {isAr ? "زيارة موثّقة" : "Verified"}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-ink-2 leading-relaxed mb-3">
                      “{rev.comment}”
                    </p>

                    {rev.doctorReply && (
                      <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-ink-2 mb-3">
                        <p className="font-bold text-accent mb-0.5">
                          {rev.doctor
                            ? isAr
                              ? rev.doctor.nameAr
                              : rev.doctor.nameEn
                            : isAr
                              ? "رد الاستشاري"
                              : "Consultant Reply"}
                        </p>
                        <p className="leading-relaxed">{rev.doctorReply}</p>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs text-ink-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-ink truncate">
                        {displayName}
                      </p>
                      <p className="text-[11px] text-ink-3">
                        {rev.visitType === "VIRTUAL"
                          ? isAr
                            ? "استشارة أونلاين"
                            : "Online Telehealth"
                          : isAr
                            ? "زيارة بالعيادة"
                            : "In-Person Visit"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleHelpful(rev.id)}
                      disabled={isHelpfulClicked}
                      className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        isHelpfulClicked
                          ? "bg-sky-50 border-sky-200 text-accent"
                          : "bg-white border-border text-ink-3 hover:border-accent hover:text-accent"
                      }`}
                    >
                      <i className="fa-regular fa-thumbs-up" aria-hidden="true"></i>
                      <span>{rev.helpfulCount}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

