/**
 * Single source of truth for site-wide content and configuration.
 * Update contact details, doctors, and specialties here — every page
 * reads from this file so nothing is duplicated in markup.
 */

export const site = {
  name: "AET Clinics",
  tagline: "Medical Excellence in Cairo, Egypt",
  description:
    "Premier Neurosurgery and Psychiatry in Sheikh Zayed City, Cairo, Egypt.",
  url: "https://aetclinics.com",
} as const;

export const contact = {
  phoneDisplayEbrahim: "+20 1015765546",
  phoneHrefEbrahim: "tel:+201015765546",
  whatsappEbrahim: "https://wa.me/201015765546",
  phoneDisplayAhmed: "+20 1002334562",
  phoneHrefAhmed: "tel:+201002334562",
  whatsappAhmed: "https://wa.me/201002334562",
  // Default clinic contact (Dr. Ahmed Nageeb)
  phoneDisplay: "+20 1002334562",
  phoneHref: "tel:+201002334562",
  whatsapp: "https://wa.me/201002334562",
  email: "care@aetclinics.com",
  address: "Sheikh Zayed City, Giza, Egypt",
  addressAr: "مدينة الشيخ زايد، الجيزة، مصر",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sheikh+Zayed+City+Giza+Egypt",
  openingHours: {
    open: 10,
    close: 20,
    timezone: "Africa/Cairo",
  },
} as const;

export interface NavLink {
  label: string;
  href: string;
  /** Optional highlight (e.g. the primary "Book" CTA). */
  emphasized?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "Dr. Ahmed Nageeb Taha", href: "/neurosurgery" },
  { label: "Dr. Ebrahim Taha", href: "/psychiatry" },
  { label: "About Us", href: "/about" },
  { label: "Book Appointment", href: "/book", emphasized: true },
];

export interface Doctor {
  id: "ahmed" | "ebrahim";
  name: string;
  title: string;
  bio: string;
  specialtySlug: string;
  image?: string;
}

export const doctors: Doctor[] = [
  {
    id: "ahmed",
    name: "Dr. Ahmed Nageeb Taha",
    title: "Consultant Neurosurgeon",
    bio: "An expert in complex brain and spine surgeries, Dr. Nageeb utilizes the latest minimally invasive techniques to ensure rapid recovery and superior neurological outcomes. He leads the neurosurgical division with precision and dedication.",
    specialtySlug: "/neurosurgery",
    image: "/images/dr-nageeb-suite.jpg",
  },
  {
    id: "ebrahim",
    name: "Dr. Ebrahim Taha",
    title: "Consultant Psychiatrist",
    bio: "With decades of distinguished clinical experience in mental healthcare, Dr. Ebrahim Taha provides comprehensive, evidence-based psychiatric evaluation, psychotherapy, and supportive counseling for patients and their families — walking with you step by step with complete privacy and a clear plan.",
    specialtySlug: "/psychiatry",
    image: "/images/dr-ebrahim-taha.jpg",
  },
];

export interface SpecialtyTreatment {
  icon: string;
  title: string;
  description: string;
  reasonKey?: string;
}

export interface Specialty {
  /** URL segment, e.g. "neurosurgery" -> /neurosurgery */
  slug: string;
  name: string;
  /** Font Awesome icon class. */
  icon: string;
  /** Short blurb used on the home page service cards. */
  summary: string;
  /** Hero heading on the specialty page, split across two lines. */
  heroTitle: [string, string];
  heroDescription: string;
  /** Heading for the treatments section, split across two lines. */
  treatmentsTitle: [string, string];
  treatments: SpecialtyTreatment[];
}

export const specialties: Specialty[] = [
  {
    slug: "neurosurgery",
    name: "Neurosurgery & Spine",
    icon: "fa-solid fa-brain",
    summary:
      "Specialized surgical and minimally invasive care for complex brain, spine, and peripheral nerve conditions led by Dr. Ahmed Nageeb Taha.",
    heroTitle: ["Advanced", "Neurosurgery & Spine"],
    heroDescription:
      "Led by Dr. Ahmed Nageeb Taha, our Neurosurgery department is dedicated to providing world-class surgical and non-surgical treatments for complex conditions affecting the brain, spine, and peripheral nervous system.",
    treatmentsTitle: ["What We", "Treat"],
    treatments: [
      {
        icon: "fa-solid fa-x-ray",
        title: "Spinal Disorders",
        description:
          "Minimally invasive spine surgery, microdiscectomy, treatment for herniated discs, spinal stenosis, and complex spinal reconstruction.",
        reasonKey: "first-visit",
      },
      {
        icon: "fa-solid fa-head-side-virus",
        title: "Brain Tumors",
        description:
          "Advanced oncological neurosurgery focusing on the safe removal of benign and malignant brain tumors with cranial navigation.",
        reasonKey: "mri-review",
      },
      {
        icon: "fa-solid fa-network-wired",
        title: "Peripheral Nerve",
        description:
          "Expert surgical interventions for carpal tunnel syndrome, ulnar neuropathy, and peripheral nerve trauma repair.",
        reasonKey: "first-visit",
      },
      {
        icon: "fa-solid fa-bone",
        title: "Cervical Spine & Myelopathy",
        description:
          "Microscopic anterior and posterior cervical decompression preserving spinal stability and relieving arm numbness or weakness.",
        reasonKey: "first-visit",
      },
      {
        icon: "fa-solid fa-crutch",
        title: "Minimally Invasive Fusion & Trauma",
        description:
          "Percutaneous spinal stabilization, vertebral fracture care, and motion-preserving surgical protocols for faster mobility.",
        reasonKey: "follow-up",
      },
      {
        icon: "fa-solid fa-file-waveform",
        title: "MRI Second-Opinion & Neuro-Diagnostics",
        description:
          "Detailed review of your Brain or Spine MRI/CT scans to clarify whether conservative management or surgery is truly indicated.",
        reasonKey: "mri-review",
      },
    ],
  },
  {
    slug: "psychiatry",
    name: "Psychiatry & Mental Health",
    icon: "fa-solid fa-user-doctor",
    summary:
      "Compassionate, consultant-led mental healthcare, psychiatric evaluation, and evidence-based personalized therapy with Dr. Ebrahim Taha.",
    heroTitle: ["Compassionate", "Mental Healthcare"],
    heroDescription:
      "Led by Consultant Psychiatrist Dr. Ebrahim Taha, our Psychiatry department offers a safe, private environment for comprehensive evaluation, psychotherapy, and clear long-term recovery plans for you and your family.",
    treatmentsTitle: ["How We", "Help"],
    treatments: [
      {
        icon: "fa-solid fa-cloud-rain",
        title: "Mood Disorders & Depression",
        description:
          "Evidence-based therapies and medical management for depression, bipolar disorder, and chronic mood dysregulation.",
      },
      {
        icon: "fa-solid fa-wind",
        title: "Anxiety, Panic & OCD",
        description:
          "Targeted treatments for generalized anxiety disorder, panic attacks, PTSD, and obsessive-compulsive disorder.",
      },
      {
        icon: "fa-solid fa-comments",
        title: "Psychotherapy & Family Guidance",
        description:
          "Cognitive Behavioral Therapy (CBT), supportive counseling, and family sessions walking you through recovery step by step.",
      },
    ],
  },
];

export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((s) => s.slug === slug);
}
