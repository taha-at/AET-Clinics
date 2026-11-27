"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePortalDoctor } from "@/lib/portal-doctor";

interface DbRecord {
  id: string;
  doctorId: string;
  patientName: string;
  patientId: string;
  title: string;
  type: string;
  icon: string;
  date: string;
  size: string;
  status: string;
  summary: string;
}

interface PatientOption {
  id: string;
  name: string;
}

const CATEGORIES = [
  "All",
  "Imaging / MRI",
  "Radiology",
  "Lab Report",
  "Diagnostic Study",
  "Assessment",
] as const;

export default function MedicalRecords() {
  const activeDoctor = usePortalDoctor();
  const [records, setRecords] = useState<DbRecord[]>([]);
  const [patients, setPatients] = useState<PatientOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [previewRecord, setPreviewRecord] = useState<DbRecord | null>(null);

  // New diagnostic record modal
  const [showAdd, setShowAdd] = useState(false);
  const [patientId, setPatientId] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Imaging / MRI");
  const [summary, setSummary] = useState("");
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [recRes, patRes] = await Promise.all([
        fetch(
          `/api/records?doctorId=${activeDoctor}&type=${encodeURIComponent(category)}&q=${encodeURIComponent(query)}`,
        ),
        fetch(`/api/patients?doctorId=${activeDoctor}`),
      ]);
      if (recRes.ok) {
        const d = (await recRes.json()) as { records?: DbRecord[] };
        setRecords(d.records ?? []);
      }
      if (patRes.ok) {
        const p = (await patRes.json()) as { patients?: PatientOption[] };
        const list = p.patients ?? [];
        setPatients(list);
        if (list.length > 0) {
          setPatientId((prev) =>
            list.some((item) => item.id === prev) ? prev : list[0].id,
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }, [activeDoctor, category, query]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !title.trim() || !summary.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: activeDoctor,
          patientId,
          title,
          type,
          summary,
        }),
      });
      if (res.ok) {
        setTitle("");
        setSummary("");
        setShowAdd(false);
        await loadData();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-ink">
            Medical Records &amp; Diagnostics
          </h1>
          <p className="text-ink-3 text-sm mt-1">
            Secure patient diagnostic reports, MRIs, and clinical assessments stored in SQLite.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="btn btn-primary text-xs sm:text-sm"
          >
            <i className="fa-solid fa-plus" aria-hidden="true"></i>
            Log Diagnostic File
          </button>
        </div>
      </header>

      <section className="bg-bg-secondary border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-border bg-slate-50/60 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-lg font-bold text-ink">
              Recent Files ({records.length})
            </h2>
            <div className="relative w-full sm:w-72">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-ink-3 text-sm"></i>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by patient or file..."
                aria-label="Filter medical records"
                className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-xl bg-white focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  category === cat
                    ? "bg-accent text-white border-accent"
                    : "bg-white text-ink-3 border-border hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border">
          {loading ? (
            <div className="p-10 text-center text-sm text-ink-3">
              Loading diagnostic records...
            </div>
          ) : records.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-3">
              No diagnostic records match the current filter.
            </div>
          ) : (
            records.map((record) => (
              <div
                key={record.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl shrink-0">
                    <i className={record.icon} aria-hidden="true"></i>
                  </div>
                  <div>
                    <p className="text-base font-bold text-ink">{record.title}</p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-ink-3 mt-1">
                      <Link
                        href={`/dashboard/doctor/patient/${record.patientId}`}
                        className="text-accent hover:underline font-semibold"
                      >
                        {record.patientName}
                      </Link>
                      <span>·</span>
                      <span>{record.type}</span>
                      <span>·</span>
                      <span>{record.date}</span>
                      <span>·</span>
                      <span>{record.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-ink-2">
                    {record.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewRecord(record)}
                    className="btn btn-outline text-xs px-3 py-1.5"
                    title="View Diagnostic Summary"
                  >
                    <i className="fa-regular fa-eye" aria-hidden="true"></i>
                    Inspect
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Log New Diagnostic File Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleAddRecord}
            className="bg-white border border-border rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h2 className="text-lg font-bold text-ink">Log Diagnostic File</h2>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-ink-3 flex items-center justify-center"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-2">Patient *</label>
              <select
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                className="p-2.5 border border-border rounded-xl text-sm bg-white"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-2">
                Document / Scan Title *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Cervical MRI Contrast Study"
                className="p-2.5 border border-border rounded-xl text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-2">Category</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="p-2.5 border border-border rounded-xl text-sm bg-white"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-ink-2">
                Clinical Findings Summary *
              </label>
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Key findings or assessment notes..."
                className="p-2.5 border border-border rounded-xl text-sm resize-y"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="btn btn-outline text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary text-xs"
              >
                {saving ? "Saving..." : "Save Record"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Record Preview Modal */}
      {previewRecord && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-border rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                {previewRecord.type}
              </span>
              <button
                type="button"
                onClick={() => setPreviewRecord(null)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-ink-3 flex items-center justify-center"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
            <div className="py-5 space-y-3">
              <h3 className="text-lg font-bold text-ink">{previewRecord.title}</h3>
              <p className="text-xs text-ink-3">
                Patient: <strong>{previewRecord.patientName}</strong> ·{" "}
                {previewRecord.date} · {previewRecord.size}
              </p>
              <div className="p-4 rounded-2xl bg-slate-50 border border-border text-sm text-ink-2 leading-relaxed">
                {previewRecord.summary}
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewRecord(null)}
                className="btn btn-outline text-xs"
              >
                Close
              </button>
              <Link
                href={`/dashboard/doctor/patient/${previewRecord.patientId}`}
                onClick={() => setPreviewRecord(null)}
                className="btn btn-primary text-xs"
              >
                Open Patient Chart
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
