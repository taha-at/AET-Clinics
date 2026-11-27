"use client";

import { useCallback, useEffect, useState } from "react";
import { usePortalDoctor } from "@/lib/portal-doctor";

interface ReviewRow {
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
  approved: boolean;
  helpfulCount: number;
  createdAt: string;
}

interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  communicationAvg: number;
  punctualityAvg: number;
  environmentAvg: number;
}

interface InquiryRow {
  id: string;
  doctorId: string;
  forWhom: string;
  concernTags: string;
  story: string;
  locale: string;
  status: string;
  createdAt: string;
}

export default function DoctorReviewsAndInquiriesPage() {
  const activeDoctor = usePortalDoctor();
  const [tab, setTab] = useState<"reviews" | "inquiries">("reviews");
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    try {
      const [revRes, inqRes] = await Promise.all([
        fetch(`/api/reviews?doctorId=${activeDoctor}&includeHidden=true`),
        fetch(`/api/inquiries?doctorId=${activeDoctor}`),
      ]);
      if (revRes.ok) {
        const d = (await revRes.json()) as {
          reviews?: ReviewRow[];
          stats?: ReviewStats;
        };
        setReviews(d.reviews ?? []);
        setStats(d.stats ?? null);
      }
      if (inqRes.ok) {
        const i = (await inqRes.json()) as { inquiries?: InquiryRow[] };
        setInquiries(i.inquiries ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [activeDoctor]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleReplySubmit = async (reviewId: string) => {
    const text = replyDrafts[reviewId]?.trim();
    if (!text) return;
    const res = await fetch(`/api/reviews/${reviewId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ doctorReply: text }),
    });
    if (res.ok) {
      setReplyDrafts((prev) => ({ ...prev, [reviewId]: "" }));
      await loadAll();
    }
  };

  const handleToggleApproved = async (review: ReviewRow) => {
    await fetch(`/api/reviews/${review.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: !review.approved }),
    });
    await loadAll();
  };

  const handleDeleteReview = async (id: string) => {
    await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    await loadAll();
  };

  const handleInquiryStatus = async (id: string, status: string) => {
    await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadAll();
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink">
            Patient Ratings &amp; Intake Inquiries
          </h1>
          <p className="text-ink-3 text-sm mt-1">
            Reply to verified patient ratings, moderate visibility, and review assessment inquiries.
          </p>
        </div>

        <div className="inline-flex p-1 bg-slate-100 border border-border rounded-full">
          <button
            type="button"
            onClick={() => setTab("reviews")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              tab === "reviews"
                ? "bg-accent text-white shadow-xs"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            Reviews ({reviews.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("inquiries")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              tab === "inquiries"
                ? "bg-accent text-white shadow-xs"
                : "text-ink-2 hover:text-ink"
            }`}
          >
            Path Inquiries ({inquiries.length})
          </button>
        </div>
      </header>

      {tab === "reviews" ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
              <p className="text-xs uppercase font-semibold text-ink-3">
                Average Score
              </p>
              <p className="text-2xl font-bold text-ink mt-1">
                {stats ? stats.averageRating.toFixed(1) : "5.0"} / 5.0
              </p>
            </div>
            <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
              <p className="text-xs uppercase font-semibold text-ink-3">
                Communication
              </p>
              <p className="text-2xl font-bold text-ink mt-1">
                {stats ? stats.communicationAvg.toFixed(1) : "5.0"} / 5.0
              </p>
            </div>
            <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
              <p className="text-xs uppercase font-semibold text-ink-3">
                Punctuality
              </p>
              <p className="text-2xl font-bold text-ink mt-1">
                {stats ? stats.punctualityAvg.toFixed(1) : "5.0"} / 5.0
              </p>
            </div>
            <div className="bg-bg-secondary border border-border rounded-xl p-5 shadow-sm">
              <p className="text-xs uppercase font-semibold text-ink-3">
                Suite Comfort
              </p>
              <p className="text-2xl font-bold text-ink mt-1">
                {stats ? stats.environmentAvg.toFixed(1) : "5.0"} / 5.0
              </p>
            </div>
          </div>

          <section className="bg-bg-secondary border border-border rounded-2xl shadow-sm divide-y divide-border overflow-hidden">
            {loading ? (
              <div className="p-10 text-center text-sm text-ink-3">
                Loading patient reviews...
              </div>
            ) : reviews.length === 0 ? (
              <div className="p-10 text-center text-sm text-ink-3">
                No reviews recorded for this department yet.
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="p-5 sm:p-6 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-sm text-ink">
                        {rev.isAnonymous ? "Verified Patient (Anonymous)" : rev.patientName}
                      </span>
                      <span className="text-amber-500 text-xs font-bold">
                        {rev.rating}★
                      </span>
                      {rev.verified && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Verified Visit {rev.referenceCode ? `(${rev.referenceCode})` : ""}
                        </span>
                      )}
                      {!rev.approved && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">
                          Hidden
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleApproved(rev)}
                        className="btn btn-outline text-xs px-3 py-1"
                      >
                        {rev.approved ? "Hide" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev.id)}
                        className="btn btn-outline text-xs px-3 py-1 text-red-600 border-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-ink-2 leading-relaxed">
                    “{rev.comment}”
                  </p>

                  {rev.doctorReply && (
                    <div className="p-3 rounded-xl bg-sky-50 border border-sky-100 text-xs text-ink-2">
                      <strong className="text-accent">Your Reply:</strong>{" "}
                      {rev.doctorReply}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      value={replyDrafts[rev.id] ?? ""}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({
                          ...prev,
                          [rev.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        rev.doctorReply
                          ? "Update official consultant reply..."
                          : "Write an official consultant reply..."
                      }
                      className="flex-1 px-3.5 py-2 border border-border rounded-xl bg-white text-xs sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => handleReplySubmit(rev.id)}
                      className="btn btn-primary text-xs px-4 py-2"
                    >
                      Save Reply
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </>
      ) : (
        <section className="bg-bg-secondary border border-border rounded-2xl shadow-sm divide-y divide-border overflow-hidden">
          {inquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-3">
              No assessment inquiries submitted for this department yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-ink">
                      For: {inq.forWhom}
                    </span>
                    {inq.concernTags && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-sky-50 text-accent border border-sky-200 font-medium">
                        {inq.concernTags}
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        inq.status === "NEW"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    {inq.story}
                  </p>
                </div>

                {inq.status === "NEW" && (
                  <button
                    type="button"
                    onClick={() => handleInquiryStatus(inq.id, "REVIEWED")}
                    className="btn btn-outline text-xs px-3.5 py-1.5 shrink-0"
                  >
                    Mark Reviewed
                  </button>
                )}
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

