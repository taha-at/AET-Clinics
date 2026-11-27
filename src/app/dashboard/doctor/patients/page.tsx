"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePortalDoctor } from "@/lib/portal-doctor";

interface DbPatient {
  id: string;
  doctorId: string;
  initials: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  condition: string;
  lastVisit: string;
  status: string;
}

export default function PatientDirectory() {
  const activeDoctor = usePortalDoctor();
  const [patients, setPatients] = useState<DbPatient[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("35");
  const [newGender, setNewGender] = useState("Female");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newCondition, setNewCondition] = useState("");
  const [saving, setSaving] = useState(false);

  const loadPatients = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/patients?doctorId=${activeDoctor}&q=${encodeURIComponent(query)}`,
      );
      if (res.ok) {
        const data = (await res.json()) as { patients?: DbPatient[] };
        setPatients(data.patients ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [activeDoctor, query]);

  useEffect(() => {
    void loadPatients();
  }, [loadPatients]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim() || !newCondition.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: activeDoctor,
          name: newName,
          age: Number.parseInt(newAge, 10) || 35,
          gender: newGender,
          phone: newPhone,
          email: newEmail,
          condition: newCondition,
        }),
      });
      if (res.ok) {
        setNewName("");
        setNewPhone("");
        setNewEmail("");
        setNewCondition("");
        setShowModal(false);
        await loadPatients();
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
            Patient Directory
          </h1>
          <p className="text-ink-3 text-sm mt-1">
            Browse and manage registered clinical cases for{" "}
            {activeDoctor === "ebrahim"
              ? "Dr. Ebrahim Taha (Psychiatry)"
              : "Dr. Ahmed Nageeb Taha (Neurosurgery)"}
            .
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="btn btn-primary text-sm"
          >
            <i className="fa-solid fa-user-plus" aria-hidden="true"></i>
            Register Patient
          </button>
        </div>
      </header>

      <section className="bg-bg-secondary border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-border bg-slate-50/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg font-bold text-ink">
            Clinical Records ({patients.length})
          </h2>
          <div className="relative w-full sm:w-80">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-ink-3 text-sm"></i>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, condition or ID..."
              aria-label="Search patients"
              className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-xl bg-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        <div className="divide-y divide-border">
          {loading ? (
            <div className="p-10 text-center text-sm text-ink-3">
              Loading patients from database...
            </div>
          ) : patients.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-3">
              No patients found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            patients.map((patient) => (
              <div
                key={patient.id}
                className="p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-base shrink-0">
                    {patient.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/dashboard/doctor/patient/${patient.id}`}
                        className="text-base font-bold text-ink hover:text-accent transition-colors"
                      >
                        {patient.name}
                      </Link>
                      <span className="text-xs text-ink-3">
                        ({patient.gender}, {patient.age}y)
                      </span>
                    </div>
                    <p className="text-xs text-accent font-medium mt-0.5">
                      {patient.condition}
                    </p>
                    <p className="text-xs text-ink-3 mt-0.5">
                      Phone: <span dir="ltr">{patient.phone}</span> · Last Visit:{" "}
                      {patient.lastVisit}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                    {patient.status}
                  </span>
                  <Link
                    href={`/dashboard/doctor/patient/${patient.id}`}
                    className="btn btn-outline text-xs px-3.5 py-1.5"
                  >
                    View Chart
                    <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Register Patient Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleRegister}
            className="bg-white border border-border rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h2 className="text-lg font-bold text-ink">Register New Patient</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 text-ink-3 flex items-center justify-center"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-name" className="text-xs font-semibold text-ink-2">
                Full Name *
              </label>
              <input
                id="reg-name"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Mona El-Sayed"
                className="p-2.5 border border-border rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-age" className="text-xs font-semibold text-ink-2">
                  Age
                </label>
                <input
                  id="reg-age"
                  type="number"
                  min={1}
                  max={120}
                  value={newAge}
                  onChange={(e) => setNewAge(e.target.value)}
                  className="p-2.5 border border-border rounded-xl text-sm"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-gender" className="text-xs font-semibold text-ink-2">
                  Gender
                </label>
                <select
                  id="reg-gender"
                  value={newGender}
                  onChange={(e) => setNewGender(e.target.value)}
                  className="p-2.5 border border-border rounded-xl text-sm bg-white"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-phone" className="text-xs font-semibold text-ink-2">
                Phone / WhatsApp *
              </label>
              <input
                id="reg-phone"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="p-2.5 border border-border rounded-xl text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-email" className="text-xs font-semibold text-ink-2">
                Email (Optional)
              </label>
              <input
                id="reg-email"
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="patient@example.com"
                className="p-2.5 border border-border rounded-xl text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-cond" className="text-xs font-semibold text-ink-2">
                Primary Diagnosis / Reason *
              </label>
              <input
                id="reg-cond"
                required
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                placeholder={
                  activeDoctor === "ebrahim"
                    ? "e.g. Generalized Anxiety Disorder"
                    : "e.g. Lumbar Disc Herniation"
                }
                className="p-2.5 border border-border rounded-xl text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="btn btn-outline text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary text-xs"
              >
                {saving ? "Saving..." : "Save Patient File"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
