"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

interface DbNote {
  id: string;
  title: string;
  body: string;
  author: string;
  attachmentLabel: string | null;
  createdAt: string;
}

interface DbPrescription {
  id: string;
  medication: string;
  dosage: string;
  instructions: string;
  prescribedBy: string;
  prescribedAt: string;
}

interface DbRecord {
  id: string;
  title: string;
  type: string;
  icon: string;
  dateLabel: string;
  sizeLabel: string;
  status: string;
}

interface DbPatientDetail {
  id: string;
  doctorId: string;
  initials: string;
  name: string;
  age: number;
  gender: string;
  dob: string;
  phone: string;
  email: string;
  condition: string;
  lastVisit: string;
  status: string;
  notes: DbNote[];
  prescriptions: DbPrescription[];
  records: DbRecord[];
}

const STATUS_OPTIONS = [
  "Under Assessment",
  "Active Treatment",
  "Post-Op Follow-up",
  "Conservative Therapy",
  "Routine Surveillance",
  "30-Day Roadmap · Day 1",
  "30-Day Roadmap · Week 2",
  "Discharged",
];

function formatNoteDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function PatientChartClient({ id }: { id: string }) {
  const [patient, setPatient] = useState<DbPatientDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [noteBody, setNoteBody] = useState("");
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const [showRxForm, setShowRxForm] = useState(false);
  const [rxMed, setRxMed] = useState("");
  const [rxDosage, setRxDosage] = useState("");
  const [rxInstructions, setRxInstructions] = useState("");

  const loadPatient = useCallback(async () => {
    try {
      const res = await fetch(`/api/patients/${encodeURIComponent(id)}`);
      if (!res.ok) {
        setPatient(null);
        return;
      }
      const data = (await res.json()) as {
        ok: boolean;
        patient?: DbPatientDetail;
      };
      if (data.ok && data.patient) {
        setPatient(data.patient);
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadPatient();
  }, [loadPatient]);

  if (loading) {
    return (
      <div className="p-12 text-center text-sm text-ink-3">
        Loading patient chart from database...
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="flex flex-col gap-6">
        <Link
          href="/dashboard/doctor/patients"
          className="text-sm text-ink-3 hover:text-accent flex items-center gap-2 w-fit transition-colors font-medium"
        >
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to
          Patient Directory
        </Link>
        <div className="bg-bg-secondary border border-border p-10 rounded-2xl text-center">
          <h1 className="text-xl font-bold text-ink mb-2">
            Patient Record Not Found
          </h1>
          <p className="text-sm text-ink-3 mb-5">
            No active chart exists for ID &ldquo;{id}&rdquo;.
          </p>
          <Link href="/dashboard/doctor" className="btn btn-primary text-sm">
            Return to Daily Schedule
          </Link>
        </div>
      </div>
    );
  }

  const authorName =
    patient.doctorId === "ebrahim"
      ? "Dr. Ebrahim Taha"
      : "Dr. Ahmed Nageeb Taha";

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    const res = await fetch(`/api/patients/${patient.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        body: noteBody,
        author: authorName,
      }),
    });
    if (res.ok) {
      setNoteBody("");
      setNoteSavedFeedback(true);
      window.setTimeout(() => setNoteSavedFeedback(false), 2200);
      await loadPatient();
    }
  };

  const handleSaveRx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rxMed.trim() || !rxDosage.trim()) return;
    const res = await fetch(`/api/patients/${patient.id}/prescriptions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        medication: rxMed.trim(),
        dosage: rxDosage.trim(),
        instructions: rxInstructions.trim() || "Take as directed.",
        prescribedBy: authorName,
      }),
    });
    if (res.ok) {
      setRxMed("");
      setRxDosage("");
      setRxInstructions("");
      setShowRxForm(false);
      await loadPatient();
    }
  };

  const handleStatusUpdate = async (status: string) => {
    setPatient((prev) => (prev ? { ...prev, status } : prev));
    await fetch(`/api/patients/${patient.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dashboard/doctor"
        className="text-sm text-ink-3 hover:text-accent flex items-center gap-2 w-fit transition-colors font-medium no-print"
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to
        Schedule
      </Link>

      {/* Patient Header */}
      <header className="bg-bg-secondary border border-border p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-2xl sm:text-3xl shrink-0">
            {patient.initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-ink">
                {patient.name}
              </h1>
              <select
                value={patient.status}
                onChange={(e) => handleStatusUpdate(e.target.value)}
                aria-label="Patient status"
                className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-pointer"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
                {!STATUS_OPTIONS.includes(patient.status) && (
                  <option value={patient.status}>{patient.status}</option>
                )}
              </select>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-accent mt-1">
              {patient.condition}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm text-ink-3 mt-1.5">
              <p>
                <i
                  className="fa-solid fa-cake-candles mr-1.5 text-accent"
                  aria-hidden="true"
                ></i>
                DOB: {patient.dob} ({patient.age}y) · {patient.gender}
              </p>
              <p>
                <i
                  className="fa-solid fa-phone mr-1.5 text-accent"
                  aria-hidden="true"
                ></i>
                <span dir="ltr">{patient.phone}</span>
              </p>
              <p>
                <i
                  className="fa-solid fa-envelope mr-1.5 text-accent"
                  aria-hidden="true"
                ></i>
                {patient.email}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 self-stretch sm:self-auto justify-end no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-outline text-xs sm:text-sm"
          >
            <i className="fa-solid fa-print" aria-hidden="true"></i> Export /
            Print Chart
          </button>
          <button
            type="button"
            onClick={() => setShowRxForm((prev) => !prev)}
            className="btn btn-primary text-xs sm:text-sm"
          >
            <i
              className="fa-solid fa-prescription-bottle-medical"
              aria-hidden="true"
            ></i>
            Write Rx
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Clinical Actions & Timeline */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <form
            onSubmit={handleSaveNote}
            className="bg-bg-secondary border border-border rounded-2xl shadow-sm p-6 no-print"
          >
            <h2 className="text-lg font-bold text-ink mb-3 flex items-center gap-2">
              <i
                className="fa-solid fa-notes-medical text-accent"
                aria-hidden="true"
              ></i>
              Add Clinical Note
            </h2>
            <textarea
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full border border-border rounded-xl p-4 min-h-[130px] bg-white text-ink text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-y"
              placeholder="Enter consultation findings, physical or psychiatric exam observations, and management plan..."
            />

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn btn-primary text-sm">
                <i className="fa-solid fa-floppy-disk" aria-hidden="true"></i>
                Save Note to Record
              </button>
              <button
                type="button"
                onClick={() => setShowRxForm((prev) => !prev)}
                className="btn btn-outline text-sm"
              >
                <i
                  className="fa-solid fa-prescription-bottle-medical"
                  aria-hidden="true"
                ></i>
                {showRxForm ? "Close Prescription Form" : "Write Prescription"}
              </button>
              {noteSavedFeedback && (
                <span className="text-xs font-semibold text-emerald-600 inline-flex items-center gap-1.5">
                  <i className="fa-solid fa-check" aria-hidden="true"></i>
                  Saved to database
                </span>
              )}
            </div>
          </form>

          {showRxForm && (
            <form
              onSubmit={handleSaveRx}
              className="bg-sky-50/70 border border-sky-200 rounded-2xl p-6 flex flex-col gap-4 no-print"
            >
              <h3 className="text-base font-bold text-ink">
                New Prescription ({authorName})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={rxMed}
                  onChange={(e) => setRxMed(e.target.value)}
                  placeholder="Medication & strength (e.g. Escitalopram 10 mg)"
                  className="p-2.5 border border-border rounded-xl bg-white text-sm"
                />
                <input
                  required
                  value={rxDosage}
                  onChange={(e) => setRxDosage(e.target.value)}
                  placeholder="Dosage (e.g. 1 tablet daily)"
                  className="p-2.5 border border-border rounded-xl bg-white text-sm"
                />
              </div>
              <input
                value={rxInstructions}
                onChange={(e) => setRxInstructions(e.target.value)}
                placeholder="Instructions & duration..."
                className="p-2.5 border border-border rounded-xl bg-white text-sm"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRxForm(false)}
                  className="btn btn-outline text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary text-xs">
                  Add Prescription
                </button>
              </div>
            </form>
          )}

          <div className="bg-bg-secondary border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <i className="fa-solid fa-timeline text-accent" aria-hidden="true"></i>
              Patient Timeline &amp; History
            </h2>
            <div className="border-l-2 border-sky-200 ml-3 pl-6 py-2 flex flex-col gap-6">
              {patient.notes.map((entry, idx) => (
                <div key={entry.id} className="relative">
                  <div
                    className={`absolute -left-8 top-1 w-3.5 h-3.5 rounded-full ring-4 ${
                      idx === 0
                        ? "bg-emerald-500 ring-emerald-100"
                        : "bg-accent ring-sky-100"
                    }`}
                  ></div>
                  <p className="text-xs font-bold text-accent uppercase tracking-wider">
                    {formatNoteDate(entry.createdAt)} · {entry.author}
                  </p>
                  <h3 className="font-bold text-ink text-base mt-0.5">
                    {entry.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-2 mt-1 leading-relaxed">
                    {entry.body}
                  </p>
                  {entry.attachmentLabel && (
                    <Link
                      href="/dashboard/doctor/records"
                      className="mt-3 flex items-center gap-2 text-accent bg-sky-50 px-3.5 py-2 rounded-xl border border-sky-100 hover:bg-sky-100 transition-colors w-fit text-xs font-semibold"
                    >
                      <i
                        className="fa-solid fa-file-image text-sm"
                        aria-hidden="true"
                      ></i>
                      {entry.attachmentLabel}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Prescriptions & Diagnostic Files */}
        <div className="flex flex-col gap-6">
          <div className="bg-bg-secondary border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <i
                className="fa-solid fa-prescription text-accent"
                aria-hidden="true"
              ></i>
              Active Prescriptions
            </h2>
            {patient.prescriptions.length === 0 ? (
              <p className="text-xs text-ink-3">
                No active prescriptions recorded yet.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {patient.prescriptions.map((rx) => (
                  <div
                    key={rx.id}
                    className="p-3.5 border border-border rounded-xl bg-slate-50/70"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-bold text-xs sm:text-sm text-ink">
                        {rx.medication}
                      </p>
                      <span className="text-[10px] text-ink-3">
                        {rx.prescribedAt}
                      </span>
                    </div>
                    <p className="text-xs text-accent font-medium mt-0.5">
                      {rx.dosage}
                    </p>
                    <p className="text-xs text-ink-3 mt-1">{rx.instructions}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-bg-secondary border border-border rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
              <i
                className="fa-solid fa-folder-closed text-accent"
                aria-hidden="true"
              ></i>
              Diagnostic Records
            </h2>
            {patient.records.length === 0 ? (
              <p className="text-xs text-ink-3">
                No diagnostic files attached yet.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {patient.records.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-center justify-between p-3.5 border border-border rounded-xl bg-slate-50/60"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <i
                        className={`${rec.icon} text-xl shrink-0`}
                        aria-hidden="true"
                      ></i>
                      <div className="min-w-0">
                        <p className="font-semibold text-xs sm:text-sm text-ink truncate">
                          {rec.title}
                        </p>
                        <p className="text-[11px] text-ink-3">
                          {rec.dateLabel} · {rec.sizeLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Link
              href="/dashboard/doctor/records"
              className="w-full mt-4 border border-dashed border-border rounded-xl p-3.5 text-xs font-semibold text-ink-3 hover:text-accent hover:border-accent hover:bg-sky-50/30 transition-all text-center block no-print"
            >
              <i
                className="fa-solid fa-folder-open mr-2 text-accent"
                aria-hidden="true"
              ></i>
              Open Diagnostic Vault
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
