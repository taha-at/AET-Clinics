"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import DoctorReviewsSection from "@/components/reviews/DoctorReviewsSection";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { contact, type Specialty } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { neuro, specialtiesI18n, t } from "@/lib/i18n";

interface SpecialtyPageProps {
  specialty: Specialty;
}

const NEURO_PATHWAY = [
  {
    step: "01",
    title: { en: "Imaging & Neuro Exam", ar: "الفحص العصبي والأشعة" },
    desc: {
      en: "Detailed clinical exam paired with slice-by-slice MRI/CT evaluation.",
      ar: "فحص إكلينيكي دقيق مع قراءة شاملة لمقاطع الرنين المغناطيسي والمقطعية.",
    },
  },
  {
    step: "02",
    title: { en: "Conservative-First Plan", ar: "الأولوية للعلاج التحفظي" },
    desc: {
      en: "Surgery is recommended only when clearly indicated — never as a default.",
      ar: "لا نلجأ للتدخل الجراحي إلا عند الضرورة الطبية الواضحة وبعد دراسة البدائل.",
    },
  },
  {
    step: "03",
    title: { en: "Microsurgical Precision", ar: "جراحة مجهرية طفيفة التوغل" },
    desc: {
      en: "Minimally invasive corridors, cranial navigation, and minimal tissue disruption.",
      ar: "تدخلات محدودة بالميكروسكوب الجراحي والملاحة العصبية لتقليل الألم وفترة التعافي.",
    },
  },
  {
    step: "04",
    title: { en: "Structured Recovery", ar: "متابعة وتعافٍ منظم" },
    desc: {
      en: "Post-operative milestone check-ins, physiotherapy guidance, and follow-up imaging.",
      ar: "جدول متابعة منظم بعد العملية مع توجيهات التأهيل الحركي ومراجعة الأشعة.",
    },
  },
];

const NEURO_FAQS = [
  {
    q: {
      en: "Does every disc herniation or spine issue require surgery?",
      ar: "هل كل انزلاق غضروفي أو مشكلة في العمود الفقري تحتاج إلى جراحة؟",
    },
    a: {
      en: "No. Many lumbar and cervical disc cases respond well to targeted medication and structured physiotherapy. Dr. Ahmed Nageeb Taha recommends minimally invasive surgery only when progressive nerve compression or refractory pain makes it the safest path.",
      ar: "لا، كثير من حالات الانزلاق الغضروفي تستجيب للعلاج الدوائي الموجه والعلاج الطبيعي المنظم. يوصي د. أحمد نجيب طه بالجراحة طفيفة التوغل فقط عند وجود ضغط عصبي متزايد أو ألم مستمر يستدعي التدخل.",
    },
  },
  {
    q: {
      en: "Can Dr. Ahmed Nageeb review my Spine or Brain MRI online first?",
      ar: "هل يمكن لدكتور أحمد نجيب مراجعة أشعة الرنين أونلاين كرأي طبي ثانٍ؟",
    },
    a: {
      en: "Yes. Patients across Egypt and abroad can book a Virtual MRI Second-Opinion consultation to review existing MRI/CT scans and discuss surgical versus conservative options before traveling.",
      ar: "نعم، يمكن للمرضى من داخل مصر أو خارجها حجز استشارة أونلاين لمراجعة أشعة الرنين والمقطعية ومناقشة خطة العلاج قبل السفر.",
    },
  },
  {
    q: {
      en: "What should I bring to my neurosurgery consultation?",
      ar: "ما الذي يجب إحضاره عند زيارة عيادة جراحة المخ والأعصاب؟",
    },
    a: {
      en: "Please bring your most recent MRI or CT scan (CD or films + written report), a list of current medications, and any prior surgical or neurology summaries.",
      ar: "يُرجى إحضار أحدث أشعة رنين مغناطيسي أو أشعة مقطعية (الأسطوانة أو الأفلام والتقرير)، وقائمة الأدوية الحالية، وأي تقارير جراحية سابقة.",
    },
  },
];

/**
 * Shared page template for specialty landing pages (Neurosurgery & Spine).
 */
export default function SpecialtyPage({ specialty }: SpecialtyPageProps) {
  const { locale, isAr } = useLocale();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isNeurosurgery = specialty.slug === "neurosurgery";
  const i18n = isNeurosurgery ? specialtiesI18n.neurosurgery : null;

  const eyebrow = t(neuro.eyebrow, locale);
  const heroTitle: [string, string] =
    isNeurosurgery && isAr
      ? ["جراحة متقدمة في", "المخ والأعصاب والعمود الفقري"]
      : specialty.heroTitle;
  const heroDescription =
    isNeurosurgery && isAr
      ? "تدخلات جراحية دقيقة بقيادة د. أحمد نجيب طه، بأحدث التقنيات طفيفة التوغل لحالات المخ والعمود الفقري والأعصاب الطرفية في مدينة الشيخ زايد."
      : specialty.heroDescription;

  const treatmentsTitle: [string, string] =
    isNeurosurgery && isAr
      ? ["تخصصات جراحية", "دقيقة وشاملة"]
      : specialty.treatmentsTitle;

  return (
    <main id="main-content" className="pt-[var(--nav-height)] min-h-screen bg-bg">
      <FaqJsonLd
        items={NEURO_FAQS.map((item) => ({
          question: t(item.q, locale),
          answer: t(item.a, locale),
        }))}
      />

      <PageHero
        eyebrow={eyebrow}
        title={heroTitle}
        description={heroDescription}
        ctaHref="/book?specialty=neurosurgery"
        ctaLabel={isAr ? "احجز مع د. أحمد نجيب" : "Book Neurosurgery Visit"}
        whatsappHref={contact.whatsappAhmed}
        icon={specialty.icon}
        imageSrc={isNeurosurgery ? "/images/dr-nageeb-suite.jpg" : undefined}
        imageAlt={
          isAr
            ? "جناح استشارات د. أحمد نجيب طه"
            : "Dr. Ahmed Nageeb Taha Neurosurgical Suite"
        }
        suiteBadge={isAr ? "جناح د. أحمد نجيب طه" : "Dr. Ahmed Nageeb Taha Suite"}
        suiteTitle={
          isAr
            ? "استشارات جراحة المخ والعمود الفقري"
            : "Neurosurgery & Spine Private Suite"
        }
      />

      {/* TREATMENTS */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t(neuro.conditionsEyebrow, locale)}
            title={treatmentsTitle}
          />
          <div className="services-grid services-grid--3">
            {i18n && i18n.treatments
              ? i18n.treatments.map((treatment, idx) => {
                  const titleText = t(treatment.title, locale);
                  const reasonKey =
                    specialty.treatments[idx]?.reasonKey ?? "first-visit";
                  return (
                    <Reveal key={titleText} delay={idx * 60}>
                      <ServiceCard
                        icon={treatment.icon}
                        title={titleText}
                        description={t(treatment.desc, locale)}
                        href={`/book?specialty=neurosurgery&reason=${reasonKey}&notes=${encodeURIComponent(titleText)}`}
                        linkLabel={
                          isAr ? "حجز تقييم لهذه الحالة" : "Request Evaluation"
                        }
                      />
                    </Reveal>
                  );
                })
              : specialty.treatments.map((treatment) => (
                  <ServiceCard
                    key={treatment.title}
                    icon={treatment.icon}
                    title={treatment.title}
                    description={treatment.description}
                    href="/book?specialty=neurosurgery"
                    linkLabel={isAr ? "حجز تقييم" : "Request Evaluation"}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* SURGICAL CARE PATHWAY */}
      <section className="section bg-bg-secondary border-y border-border">
        <div className="container max-w-5xl">
          <SectionHeader
            eyebrow={isAr ? "منهجية العلاج" : "Clinical Pathway"}
            title={
              isAr
                ? ["مسار علاجي", "من التقييم للتعافي"]
                : ["From Diagnosis", "To Confident Recovery"]
            }
            description={
              isAr
                ? "نوازن بين التشخيص الدقيق، الأولوية للعلاج التحفظي، والتدخل المجهري عند الحاجة."
                : "Every case moves through structured imaging review, conservative-first evaluation, and minimally invasive care when needed."
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NEURO_PATHWAY.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 70}>
                <div className="roadmap-step h-full">
                  <span className="roadmap-step-badge">{item.step}</span>
                  <h3 className="text-base font-bold text-ink mb-2">
                    {t(item.title, locale)}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-3 leading-relaxed">
                    {t(item.desc, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REMOTE MRI SECOND-OPINION BANNER */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container max-w-5xl">
          <div className="p-6 sm:p-9 rounded-3xl bg-gradient-to-r from-sky-50 via-white to-slate-50 border border-sky-200/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-accent text-xs font-bold uppercase tracking-wider mb-3">
                <i className="fa-solid fa-file-waveform" aria-hidden="true"></i>
                {isAr ? "رأي طبي ثانٍ ومراجعة الأشعة" : "Remote MRI Second Opinion"}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-ink mb-2">
                {isAr
                  ? "هل لديك أشعة رنين للمخ أو العمود الفقري وتحتاج لرأي استشاري؟"
                  : "Need an Expert Review of Your Spine or Brain MRI?"}
              </h2>
              <p className="text-sm text-ink-3 leading-relaxed">
                {isAr
                  ? "احجز استشارة عن بُعد مع د. أحمد نجيب طه لمناقشة نتائج أشعتك وتحديد ما إذا كانت الجراحة ضرورية فعلًا أم يكفي العلاج التحفظي."
                  : "Schedule a virtual consultation with Dr. Ahmed Nageeb Taha to review your scans and clarify whether conservative management or minimally invasive surgery is right for you."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/book?specialty=neurosurgery&type=virtual&reason=mri-review"
                className="btn btn-primary text-sm"
              >
                <i className="fa-solid fa-video" aria-hidden="true"></i>
                {isAr ? "احجز مراجعة أشعة أونلاين" : "Book Virtual MRI Review"}
              </Link>
              <a
                href={contact.phoneHrefAhmed}
                className="btn btn-outline text-sm"
              >
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <span dir="ltr">{contact.phoneDisplayAhmed}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PATIENT RATINGS & REVIEWS */}
      <DoctorReviewsSection doctorId="ahmed" showForm />

      {/* NEUROSURGERY FAQ */}
      <section className="section bg-bg">
        <div className="container max-w-3xl">
          <SectionHeader
            eyebrow={isAr ? "أسئلة المرضى" : "Patient Questions"}
            title={
              isAr
                ? ["الأسئلة الشائعة", "حول جراحة الأعصاب"]
                : ["Neurosurgery", "Common Questions"]
            }
          />
          <div className="space-y-3">
            {NEURO_FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              const panelId = `neuro-faq-panel-${i}`;
              return (
                <div
                  key={i}
                  className="bg-white border border-border rounded-2xl overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    className="w-full p-5 sm:p-6 text-start flex justify-between items-center gap-4 font-bold text-sm sm:text-base text-ink hover:text-accent transition-colors cursor-pointer"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span>{t(item.q, locale)}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-accent text-xs transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 text-xs sm:text-sm text-ink-3 border-t border-slate-100 leading-relaxed text-start"
                    >
                      {t(item.a, locale)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
