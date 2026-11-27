import type { Metadata } from "next";
import DrEbrahimTahaPage from "@/components/psychiatry/DrEbrahimTahaPage";

export const metadata: Metadata = {
  title: "Dr. Ebrahim Taha — Consultant Psychiatrist & Psychotherapist",
  description:
    "Consultant-led psychiatric evaluations, mood & anxiety disorder treatment, psychotherapy, and family guidance with Dr. Ebrahim Taha at AET Clinics.",
};

export default function Psychiatry() {
  return (
    <main className="pt-[var(--nav-height)] min-h-screen bg-bg">
      <DrEbrahimTahaPage />
    </main>
  );
}
