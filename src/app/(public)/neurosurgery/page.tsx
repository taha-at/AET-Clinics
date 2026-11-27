import type { Metadata } from "next";
import SpecialtyPage from "@/components/specialty/SpecialtyPage";
import { getSpecialty } from "@/lib/site";

const specialty = getSpecialty("neurosurgery")!;

export const metadata: Metadata = {
  title: specialty.name,
  description: specialty.heroDescription,
};

export default function Neurosurgery() {
  return <SpecialtyPage specialty={specialty} />;
}
