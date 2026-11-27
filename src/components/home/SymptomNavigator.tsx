"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { home as h, t, type L } from "@/lib/i18n";

interface NavigatorTopic {
  id: string;
  icon: string;
  label: L;
  specialty: "neurosurgery" | "psychiatry";
  consultant: L;
  format: "in-person" | "virtual";
  formatLabel: L;
  reason: string;
  summary: L;
  prepare: L[];
}

const TOPICS: NavigatorTopic[] = [
  {
    id: "spine",
    icon: "fa-solid fa-x-ray",
    label: { en: "Back, Neck Pain & Sciatica", ar: "آلام الظهر والرقبة وعرق النسا" },
    specialty: "neurosurgery",
    consultant: { en: "Dr. Ahmed Nageeb Taha", ar: "د. أحمد نجيب طه" },
    format: "in-person",
    formatLabel: { en: "In-Person Neuro Exam (or Virtual MRI Review)", ar: "فحص سريري بالعيادة (أو مراجعة أشعة أونلاين)" },
    reason: "first-visit",
    summary: {
      en: "Comprehensive evaluation of herniated discs, spinal stenosis, and radiating nerve pain — prioritizing conservative care before considering microsurgery.",
      ar: "تقييم شامل للانزلاق الغضروفي، وضيق القناة الشوكية، وآلام الأعصاب الممتدة — مع إعطاء الأولوية للعلاج التحفظي قبل الجراحة.",
    },
    prepare: [
      { en: "Recent Spine MRI/CT (CD or DICOM link)", ar: "أشعة الرنين المغناطيسي أو المقطعية الحديثة" },
      { en: "List of current pain medications or physiotherapy", ar: "قائمة الأدوية الحالية أو جلسات العلاج الطبيعي" },
    ],
  },
  {
    id: "cranial",
    icon: "fa-solid fa-brain",
    label: { en: "Brain Imaging & Cranial Care", ar: "أورام المخ وأشعة الرأس" },
    specialty: "neurosurgery",
    consultant: { en: "Dr. Ahmed Nageeb Taha", ar: "د. أحمد نجيب طه" },
    format: "virtual",
    formatLabel: { en: "In-Person or Remote MRI Second Opinion", ar: "حضوري أو مراجعة أشعة عن بُعد" },
    reason: "mri-review",
    summary: {
      en: "Clear, evidence-based review of brain MRI findings, neuro-oncological options, or second-opinion surgical planning.",
      ar: "مراجعة علمية دقيقة لنتائج رنين المخ وخيارات الجراحة الملاحية أو الرأي الطبي الثاني.",
    },
    prepare: [
      { en: "Contrast Brain MRI & radiology report", ar: "أشعة رنين المخ بالصبغة وتقرير الأشعة" },
      { en: "Any prior neurology or surgical summaries", ar: "أي تقارير طبية أو جراحية سابقة" },
    ],
  },
  {
    id: "nerve",
    icon: "fa-solid fa-hand-dots",
    label: { en: "Hand Numbness & Nerve Compression", ar: "تنميل اليدين واختناق الأعصاب" },
    specialty: "neurosurgery",
    consultant: { en: "Dr. Ahmed Nageeb Taha", ar: "د. أحمد نجيب طه" },
    format: "in-person",
    formatLabel: { en: "In-Person Clinical Assessment", ar: "كشف حضوري بالعيادة" },
    reason: "first-visit",
    summary: {
      en: "Targeted assessment for carpal tunnel syndrome, ulnar nerve entrapment, and peripheral nerve injuries.",
      ar: "فحص متخصص لمتلازمة النفق الرسغي، واختناق العصب الزندي، وإصابات الأعصاب الطرفية.",
    },
    prepare: [
      { en: "EMG / Nerve Conduction study (if already done)", ar: "رسم الأعصاب والعضلات (إن وُجد)" },
      { en: "Notes on when numbness or weakness worsens", ar: "ملاحظات حول أوقات زيادة التنميل أو الضعف" },
    ],
  },
  {
    id: "mood",
    icon: "fa-solid fa-cloud-rain",
    label: { en: "Depression & Low Mood", ar: "الاكتئاب وتقلبات المزاج" },
    specialty: "psychiatry",
    consultant: { en: "Dr. Ebrahim Taha", ar: "د. إبراهيم طه" },
    format: "virtual",
    formatLabel: { en: "Online Telehealth or Private Clinic Suite", ar: "استشارة عن بُعد أو في العيادة الخاصة" },
    reason: "first-visit",
    summary: {
      en: "45-minute confidential diagnostic consultation ending with a written 30-day recovery plan combining therapy and medical guidance when needed.",
      ar: "جلسة تقييم سرية لمدة ٤٥ دقيقة تنتهي بخطة تعافٍ مكتوبة لمدة ٣٠ يومًا تجمع بين العلاج النفسي والدوائي عند الحاجة.",
    },
    prepare: [
      { en: "No rigid preparation needed — just share at your pace", ar: "لا تحتاج تحضيرًا معقدًا — تحدث بطريقتك الخاصة" },
      { en: "Names of any previous psychiatric medications", ar: "أسماء أي أدوية نفسية سابقة إن وُجدت" },
    ],
  },
  {
    id: "anxiety",
    icon: "fa-solid fa-wind",
    label: { en: "Anxiety, Panic Attacks & OCD", ar: "القلق ونوبات الهلع والوسواس" },
    specialty: "psychiatry",
    consultant: { en: "Dr. Ebrahim Taha", ar: "د. إبراهيم طه" },
    format: "virtual",
    formatLabel: { en: "Online Telehealth or In-Person", ar: "استشارة عن بُعد أو حضورية" },
    reason: "first-visit",
    summary: {
      en: "Structured CBT protocols, grounding techniques, and tailored psychiatric support to calm panic cycles and intrusive thoughts.",
      ar: "بروتوكولات علاج معرفي سلوكي وتقنيات تهدئة مدروسة للتعامل مع نوبات الهلع والأفكار الوسواسية.",
    },
    prepare: [
      { en: "A brief note on triggers or sleep patterns", ar: "ملاحظات بسيطة حول المحفزات أو نمط النوم" },
      { en: "A quiet, private spot if choosing online video", ar: "مكان هادئ وخاص في حال اختيار الجلسة أونلاين" },
    ],
  },
  {
    id: "family",
    icon: "fa-solid fa-users",
    label: { en: "Family Guidance & Loved Ones", ar: "الإرشاد الأسري ودعم قريب" },
    specialty: "psychiatry",
    consultant: { en: "Dr. Ebrahim Taha", ar: "د. إبراهيم طه" },
    format: "virtual",
    formatLabel: { en: "Family Session (With Patient Consent)", ar: "جلسة إرشاد أسري (بموافقة المريض)" },
    reason: "family-guidance",
    summary: {
      en: "Guidance for parents, spouses, or caregivers of elderly loved ones — helping families support recovery without violating privacy.",
      ar: "توجيه للآباء والأزواج ومقدمي الرعاية لكبار السن لمساندة المريض بوعي مع احترام خصوصيته الكاملة.",
    },
    prepare: [
      { en: "Key questions your family wants clarified", ar: "أهم الأسئلة التي ترغب الأسرة في توضيحها" },
      { en: "Patient's explicit consent for shared participation", ar: "موافقة المريض الصريحة على الجلسة المشتركة" },
    ],
  },
];

export default function SymptomNavigator() {
  const { locale, isAr } = useLocale();
  const [selectedId, setSelectedId] = useState<string>(TOPICS[0].id);

  const active = TOPICS.find((item) => item.id === selectedId) ?? TOPICS[0];
  const deptHref = active.specialty === "psychiatry" ? "/psychiatry" : "/neurosurgery";
  const bookingHref = `/book?specialty=${active.specialty}&type=${active.format}&reason=${active.reason}`;

  return (
    <section id="navigator" className="section bg-white border-b border-border">
      <div className="container max-w-5xl">
        <div className="section-header">
          <span className="eyebrow">{t(h.navigator.eyebrow, locale)}</span>
          <h2 className="section-title">
            {t(h.navigator.title1, locale)}
            <br />
            <em>{t(h.navigator.title2, locale)}</em>
          </h2>
          <p className="section-description">{t(h.navigator.desc, locale)}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Topic selector */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {TOPICS.map((topic) => {
              const isSelected = topic.id === active.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  className={`w-full p-4 rounded-2xl border text-start flex items-center gap-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-sky-50/70 border-accent shadow-xs ring-2 ring-accent/15"
                      : "bg-slate-50/60 border-border hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 transition-colors ${
                      isSelected
                        ? "bg-accent text-white"
                        : "bg-white border border-border text-accent"
                    }`}
                  >
                    <i className={topic.icon} aria-hidden="true"></i>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink truncate">
                      {t(topic.label, locale)}
                    </p>
                    <p className="text-xs text-ink-3 truncate">
                      {t(topic.consultant, locale)}
                    </p>
                  </div>
                  <i
                    className={`fa-solid ${
                      isAr ? "fa-chevron-left" : "fa-chevron-right"
                    } text-xs ${isSelected ? "text-accent" : "text-ink-3/50"}`}
                    aria-hidden="true"
                  ></i>
                </button>
              );
            })}
          </div>

          {/* Matched Guidance Card */}
          <div className="lg:col-span-7 bg-bg-secondary border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                  {t(h.navigator.recommendedConsultant, locale)}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-ink mt-0.5">
                  {t(active.consultant, locale)}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/80 text-accent">
                <i
                  className={`fa-solid ${
                    active.format === "virtual" ? "fa-video" : "fa-hospital"
                  }`}
                  aria-hidden="true"
                ></i>
                {t(active.formatLabel, locale)}
              </span>
            </div>

            <p className="text-sm sm:text-base text-ink-2 leading-relaxed mt-5">
              {t(active.summary, locale)}
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-border/80">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-3 mb-2.5">
                {t(h.navigator.whatToPrepare, locale)}
              </p>
              <ul className="flex flex-col gap-2">
                {active.prepare.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-2"
                  >
                    <i
                      className="fa-solid fa-circle-check text-accent mt-0.5 shrink-0"
                      aria-hidden="true"
                    ></i>
                    <span>{t(item, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-border">
              <Link href={bookingHref} className="btn btn-primary text-sm">
                <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
                {t(h.navigator.bookThis, locale)}
              </Link>
              <Link href={deptHref} className="btn btn-outline text-sm">
                {t(h.navigator.exploreDept, locale)}
                <i
                  className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                  aria-hidden="true"
                ></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

