"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/site";
import { rifqa, t } from "@/lib/rifqa";
import { doctorsI18n, specialtiesI18n } from "@/lib/i18n";
import { useLocale } from "@/lib/locale-context";
import Reveal from "@/components/ui/Reveal";
import BreathingWidget from "@/components/psychiatry/BreathingWidget";
import DoctorReviewsSection from "@/components/reviews/DoctorReviewsSection";
import { FaqJsonLd } from "@/components/seo/JsonLd";

const CONCERN_TAGS = [
  { en: "Anxiety / Panic", ar: "قلق أو نوبات هلع" },
  { en: "Low Mood / Depression", ar: "اكتئاب أو حزن مستمر" },
  { en: "Sleep / Burnout", ar: "أرق أو إرهاق نفسي" },
  { en: "OCD / Intrusive Thoughts", ar: "وسواس قهري" },
  { en: "Family / Adolescent", ar: "أسرة أو يافعين" },
];

const EXTRA_FAQS = [
  {
    q: {
      ar: "كم مدة الجلسة الأولى وهل الأسعار واضحة مسبقًا؟",
      en: "How long is the first session, and are fees transparent upfront?",
    },
    a: {
      ar: "جلسة التقييم الأولى تستغرق ٤٥ دقيقة كاملة، ويتم تأكيد الرسوم وخيارات الدفع بوضوح عبر المنسق قبل موعدك دون أي تكاليف مفاجئة.",
      en: "Your initial diagnostic assessment lasts a full 45 minutes. Consultation fees and payment options are confirmed clearly with you before scheduling — no hidden charges.",
    },
  },
  {
    q: {
      ar: "هل يمكنني حجز استشارة أونلاين إذا كنت خارج القاهرة أو مصر؟",
      en: "Can I book an online session if I live outside Cairo or abroad?",
    },
    a: {
      ar: "نعم، نقدم استشارات فيديو مشفرة عالية الجودة باللغتين العربية والإنجليزية للمرضى في جميع محافظات مصر والمصريين بالخارج والمنطقة العربية.",
      en: "Yes. We provide encrypted HD telehealth consultations in both Arabic and English for patients across Egypt and internationally.",
    },
  },
];

export default function DrEbrahimTahaPage() {
  const { locale, setLocale, isAr, dir } = useLocale();
  const [forWhom, setForWhom] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [story, setStory] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const allFaqs = [...rifqa.faq.items, ...EXTRA_FAQS];

  const toggleTag = (label: string) => {
    setSelectedTags((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const composedNotes = [
    `${t(rifqa.match.forLabel, locale)}: ${t(rifqa.match.forOptions[forWhom], locale)}`,
    selectedTags.length > 0 ? selectedTags.join(", ") : "",
    story.trim(),
  ]
    .filter(Boolean)
    .join(" — ");

  const bookingHref = `/book?specialty=psychiatry&type=virtual&reason=${forWhom === 1 ? "family-guidance" : "first-visit"
    }${composedNotes ? `&notes=${encodeURIComponent(composedNotes)}` : ""}`;

  const whatsappHref = `${contact.whatsappEbrahim}?text=${encodeURIComponent(
    isAr
      ? `مرحبًا، أرغب في حجز استشارة نفسية مع د. إبراهيم طه.\n${composedNotes}`
      : `Hello, I would like to schedule a psychiatric consultation with Dr. Ebrahim Taha.\n${composedNotes}`,
  )}`;

  return (
    <div id="main-content" className="dr-ebrahim-page" dir={dir} data-lang={locale}>
      <FaqJsonLd
        items={allFaqs.map((item) => ({
          question: t(item.q, locale),
          answer: t(item.a, locale),
        }))}
      />

      {/* LANGUAGE SWITCH BAR */}
      <section className="bg-white border-b border-border/80">
        <div className="container py-3 flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>
              {isAr
                ? "مواعيد الاستشارات متاحة هذا الأسبوع (عيادة وأونلاين)"
                : "In-Clinic & Online Consultations Available"}
            </span>
          </div>

          <div className="inline-flex p-1 bg-slate-100 border border-border/70 rounded-full shadow-2xs">
            <button
              type="button"
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${!isAr ? "bg-accent text-white shadow-xs" : "text-ink-3 hover:text-ink"
                }`}
              onClick={() => setLocale("en")}
            >
              English
            </button>
            <button
              type="button"
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${isAr ? "bg-accent text-white shadow-xs" : "text-ink-3 hover:text-ink"
                }`}
              onClick={() => setLocale("ar")}
            >
              العربية
            </button>
          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE & CONSULTATION SUITE */}
      <section className="section bg-bg-secondary border-b border-border">
        <div className="container about-grid items-center">
          {/* Doctor Portrait Frame with Consultation Suite Inset */}
          <div className="relative max-w-md mx-auto w-full">
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-lg aspect-[4/5] sm:aspect-[3/4] bg-slate-100 group">
              <Image
                src="/images/dr-ebrahim-taha.jpg"
                alt={
                  isAr
                    ? "د. إبراهيم طه - استشاري الطب النفسي"
                    : "Dr. Ebrahim Taha - Consultant Psychiatrist"
                }
                fill
                sizes="(max-width: 900px) 100vw, 480px"
                className="object-cover object-top group-hover:scale-102 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex items-end p-6 sm:p-7">
                <div className="text-white space-y-1.5">
                  <span className="px-2.5 py-0.5 bg-accent/90 text-white text-[11px] font-bold rounded-full uppercase tracking-wider inline-block">
                    {isAr ? "استشاري أول الطب النفسي" : "Senior Consultant"}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight">
                    {isAr ? "د. إبراهيم طه" : "Dr. Ebrahim Taha"}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/85 font-sans">
                    {isAr
                      ? "استشاري الطب النفسي والعلاج النفسي · عيادات AET"
                      : "Consultant Psychiatrist & Psychotherapist · AET Clinics"}
                  </p>
                </div>
              </div>
            </div>

            {/* Private Suite Preview Card */}
            <div className="mt-4 p-3.5 sm:p-4 rounded-2xl bg-white border border-border shadow-xs flex items-center gap-3.5">
              <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-border">
                <Image
                  src="/images/dr-ebrahim-suite.jpg"
                  alt={
                    isAr
                      ? "جناح استشارات د. إبراهيم طه الخاص"
                      : "Dr. Ebrahim Taha Private Consultation Suite"
                  }
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-ink">
                  {isAr
                    ? "جناح استشارات خاص وعازل للصوت"
                    : "Sound-Insulated Private Suite"}
                </p>
                <p className="text-[11px] text-ink-3 leading-snug mt-0.5">
                  {isAr
                    ? "بيئة هادئة في الشيخ زايد، أو جلسات فيديو مشفرة أونلاين."
                    : "Calm private suite in Sheikh Zayed, or encrypted HD telehealth."}
                </p>
              </div>
            </div>
          </div>

          {/* Doctor Bio & Philosophy */}
          <div className="about-content text-start">
            <span className="eyebrow">
              {isAr ? "عن الاستشاري" : "Senior Clinical Consultant"}
            </span>
            <h1 className="section-title">
              {isAr ? (
                <>
                  خبرة علمية رائدة
                  <br />
                  <em>ونهج إنساني متكامل</em>
                </>
              ) : (
                <>
                  Clinical Precision
                  <br />
                  <em>With Human Compassion</em>
                </>
              )}
            </h1>

            <p className="about-text">{t(doctorsI18n[1].bio, locale)}</p>
            <p className="about-text text-sm sm:text-base text-ink-3">
              {isAr
                ? "يجمع د. إبراهيم طه بين أحدث البروتوكولات الإكلينيكية المعاصرة والرعاية الداعمة التي تضع راحة المريض وكرامته أولًا. تبدأ كل خطوة بجلسة تقييم تفصيلية تضمن التشخيص الصحيح وتضع خطة علاجية مشتركة."
                : "Dr. Ebrahim Taha combines the latest clinical psychiatric evidence with compassionate, individual-first care. Each patient receives a personalized, structured treatment plan with absolute confidentiality and ongoing family guidance."}
            </p>

            <ul className="about-features mb-8 text-sm">
              <li>
                <i className="fa-solid fa-circle-check text-accent" aria-hidden="true"></i>
                {isAr
                  ? "جلسات تقييم سريري شاملة مدتها ٤٥ دقيقة"
                  : "Comprehensive 45-minute clinical diagnostic assessments"}
              </li>
              <li>
                <i className="fa-solid fa-circle-check text-accent" aria-hidden="true"></i>
                {isAr
                  ? "علاج دوائي دقيق مع متابعة مستمرة للجرعات والاستجابة"
                  : "Evidence-based pharmacotherapy with meticulous follow-up"}
              </li>
              <li>
                <i className="fa-solid fa-circle-check text-accent" aria-hidden="true"></i>
                {isAr
                  ? "جلسات علاج نفسي وسلوكي معرفي (CBT) متخصصة"
                  : "Targeted psychotherapy and Cognitive Behavioral Therapy (CBT)"}
              </li>
              <li>
                <i className="fa-solid fa-circle-check text-accent" aria-hidden="true"></i>
                {isAr
                  ? "توجيه أسري وتثقيف نفسي بموافقة المريض الكاملة"
                  : "Structured family guidance and psychoeducation with patient consent"}
              </li>
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link href="/book?specialty=psychiatry" className="btn btn-primary text-sm">
                <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
                {isAr ? "احجز موعد مع الدكتور" : "Schedule Consultation"}
              </Link>
              <a href={contact.phoneHrefEbrahim} className="btn btn-outline text-sm">
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <span dir="ltr">{contact.phoneDisplayEbrahim}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONDITIONS WE EVALUATE & TREAT */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              {isAr ? "الحالات والخدمات" : "Specialized Care"}
            </span>
            <h2 className="section-title">
              {isAr ? (
                <>
                  مجالات
                  <br />
                  <em>التقييم والعلاج</em>
                </>
              ) : (
                <>
                  Conditions
                  <br />
                  <em>We Evaluate &amp; Treat</em>
                </>
              )}
            </h2>
            <p className="section-description">
              {isAr
                ? "بروتوكولات علاجية شاملة تعتمد على التشخيص الدقيق وجلسات العلاج النفسي والعلاج الدوائي عند الحاجة."
                : "Evidence-based psychiatric management tailored to biological, psychological, and lifestyle needs."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto justify-items-center">
            {specialtiesI18n.psychiatry.treatments.map((treatment) => {
              const treatmentTitle = t(treatment.title, locale);
              const treatmentDesc = t(treatment.desc, locale);
              return (
                <div
                  key={treatmentTitle}
                  className="service-card p-6 sm:p-8 text-center items-center flex flex-col justify-between w-full"
                >
                  <div className="flex flex-col items-center text-center w-full">
                    <div className="service-icon mb-4 mx-auto">
                      <i className={treatment.icon} aria-hidden="true"></i>
                    </div>
                    <h3 className="service-title text-xl mb-2.5 text-center">
                      {treatmentTitle}
                    </h3>
                    <p className="service-desc text-sm leading-relaxed mb-6 text-center">
                      {treatmentDesc}
                    </p>
                  </div>
                  <div className="pt-4 mt-auto border-t border-border/80 w-full flex justify-center">
                    <Link
                      href={`/book?specialty=psychiatry&notes=${encodeURIComponent(treatmentTitle)}`}
                      className="service-link text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center"
                    >
                      {isAr ? "حجز استشارة متخصصة" : "Request Evaluation"}
                      <i
                        className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 30-DAY CARE ROADMAP + BREATHING GROUNDING */}
      <section id="journey" className="section bg-bg-secondary border-y border-border">
        <div className="container max-w-5xl">
          <div className="section-header">
            <span className="eyebrow">{isAr ? "مسار الرعاية" : "Treatment Trajectory"}</span>
            <h2 className="section-title">
              {isAr ? (
                <>
                  أول ٣٠ يومًا
                  <br />
                  <em>في رحلة تعافيك</em>
                </>
              ) : (
                <>
                  Your First 30 Days
                  <br />
                  <em>A Structured Healing Path</em>
                </>
              )}
            </h2>
            <p className="section-description">{t(rifqa.journey.lead, locale)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {rifqa.journey.steps.map((step, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="roadmap-step text-center flex flex-col items-center justify-between h-full">
                  <div className="flex flex-col items-center w-full">
                    <span className="roadmap-step-badge self-center mx-auto">
                      {t(step.when, locale)}
                    </span>
                    <div className="text-2xl font-serif font-bold text-accent/30 mb-2 text-center">
                      0{i + 1}
                    </div>
                    <p className="text-sm font-medium text-ink leading-relaxed m-0 text-center">
                      {t(step.text, locale)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="max-w-md mx-auto">
            <BreathingWidget />
          </div>
        </div>
      </section>

      {/* FAMILY PARTNERSHIP */}
      <section className="section bg-white">
        <div className="container max-w-4xl">
          <div className="section-header">
            <span className="eyebrow">{isAr ? "دعم الأسرة" : "Support System"}</span>
            <h2 className="section-title">
              {isAr ? (
                <>
                  الأسرة جزء
                  <br />
                  <em>من مسار العلاج</em>
                </>
              ) : (
                <>
                  Family Partnership
                  <br />
                  <em>In Every Stage of Care</em>
                </>
              )}
            </h2>
            <p className="section-description">{t(rifqa.family.lead, locale)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {rifqa.family.items.map((item, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="p-6 bg-slate-50/70 border border-border rounded-2xl flex flex-col items-center text-center gap-3.5 h-full hover:border-accent/40 transition-colors">
                  <span className="w-11 h-11 rounded-xl bg-sky-100 text-accent flex items-center justify-center text-lg shrink-0 mx-auto">
                    <i className="fa-solid fa-heart-pulse" aria-hidden="true"></i>
                  </span>
                  <div className="w-full">
                    <h3 className="font-bold text-ink text-sm sm:text-base mb-1.5 text-center">
                      {isAr
                        ? [
                          "جلسات توجيه أسرية",
                          "تثقيف نفسي مبسط",
                          "رعاية كبار السن",
                          "تقييم اليافعين والأطفال",
                        ][i]
                        : [
                          "Family Guidance Sessions",
                          "Jargon-Free Psychoeducation",
                          "Elderly Caregiver Support",
                          "Adolescent & Child Care",
                        ][i]}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-3 m-0 leading-relaxed text-center">
                      {t(item, locale)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PATH ASSESSMENT */}
      <section id="assessment" className="section bg-bg-secondary border-t border-border">
        <div className="container max-w-2xl">
          <div className="section-header">
            <span className="eyebrow">
              {isAr ? "التقييم المبدئي" : "Initial Assessment"}
            </span>
            <h2 className="section-title text-2xl sm:text-3xl font-bold mb-2">
              {t(rifqa.match.title, locale)}
            </h2>
            <p className="section-description text-sm sm:text-base">
              {t(rifqa.match.intro, locale)}
            </p>
          </div>

          {sent ? (
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-emerald-200 text-center shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-4">
                <i className="fa-solid fa-check" aria-hidden="true"></i>
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">
                {isAr ? "تم تجهيز ملخصك بنجاح" : "Your Care Summary Is Ready"}
              </h3>
              <p className="text-ink-3 text-sm mb-6 max-w-md mx-auto leading-relaxed">
                {t(rifqa.match.success, locale)}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href={bookingHref} className="btn btn-primary text-sm">
                  {isAr ? "المتابعة لاختيار موعد" : "Proceed to Select Appointment"}
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline text-sm"
                >
                  <i
                    className="fa-brands fa-whatsapp text-emerald-600"
                    aria-hidden="true"
                  ></i>
                  {isAr ? "محادثة سريعة عبر واتساب" : "WhatsApp Coordinator"}
                </a>
              </div>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setSent(true);
                try {
                  await fetch("/api/inquiries", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      doctorId: "ebrahim",
                      forWhom: t(rifqa.match.forOptions[forWhom], locale),
                      concernTags: selectedTags,
                      story,
                      locale,
                    }),
                  });
                } catch {
                  // Keep confirmation visible even if offline
                }
              }}
              className="bg-white border border-border p-6 sm:p-9 rounded-3xl shadow-xs flex flex-col gap-6 text-start"
            >
              <div>
                <label className="block text-sm font-bold text-ink mb-2.5">
                  {t(rifqa.match.forLabel, locale)}
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {rifqa.match.forOptions.map((option, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${forWhom === i
                        ? "bg-accent text-white border-accent shadow-xs"
                        : "bg-slate-50 text-ink-2 border-border hover:border-slate-400"
                        }`}
                      onClick={() => setForWhom(i)}
                    >
                      {t(option, locale)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-bold text-ink mb-2.5">
                  {isAr
                    ? "أبرز ما يهمك مناقشته (اختياري)"
                    : "Key Focus Areas (Optional)"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {CONCERN_TAGS.map((tag) => {
                    const label = isAr ? tag.ar : tag.en;
                    const active = selectedTags.includes(label);
                    return (
                      <button
                        key={tag.en}
                        type="button"
                        onClick={() => toggleTag(label)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${active
                          ? "bg-sky-100 border-accent text-accent"
                          : "bg-white border-border text-ink-3 hover:border-slate-300"
                          }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="patient-story"
                  className="block text-sm font-bold text-ink mb-2.5"
                >
                  {t(rifqa.match.whatLabel, locale)}
                </label>
                <textarea
                  id="patient-story"
                  rows={4}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder={t(rifqa.match.whatPlaceholder, locale)}
                  className="w-full p-4 border border-border rounded-xl bg-slate-50/50 text-ink text-sm focus:outline-none focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/15 transition-all resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn btn-primary w-full justify-center btn-large"
                >
                  <i className="fa-regular fa-paper-plane" aria-hidden="true"></i>
                  {t(rifqa.match.cta, locale)}
                </button>
              </div>

              <div className="text-center pt-2 border-t border-border/80">
                <p className="text-xs text-ink-3">
                  {isAr
                    ? "تفضل الحجز المباشر دون تعبئة؟"
                    : "Prefer direct scheduling right now?"}{" "}
                  <Link
                    href="/book?specialty=psychiatry"
                    className="text-accent font-semibold hover:underline"
                  >
                    {isAr ? "انتقل لصفحة الحجز المباشر" : "Book appointment online"}
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* COMMITMENTS & MEDICAL PRIVACY */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              {isAr ? "مبادئنا الطبية" : "Clinical Standards"}
            </span>
            <h2 className="section-title">
              {isAr ? (
                <>
                  التزاماتنا
                  <br />
                  <em>تجاه كل مريض</em>
                </>
              ) : (
                <>
                  Our Clinical
                  <br />
                  <em>Commitments to You</em>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 max-w-5xl mx-auto">
            {rifqa.commitments.items.map((item, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-bg-secondary border border-border rounded-2xl p-6 shadow-2xs h-full flex flex-col items-center text-center hover:border-accent/30 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-sky-50 text-accent flex items-center justify-center text-xl mb-4 mx-auto">
                    <i className={item.icon} aria-hidden="true"></i>
                  </div>
                  <h3 className="font-bold text-ink text-base mb-2 text-center">
                    {t(item.title, locale)}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-3 m-0 leading-relaxed text-center">
                    {t(item.text, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Safety Disclaimer Banner */}
          <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-100 text-ink-2 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center text-center gap-3.5 max-w-3xl mx-auto">
            <i
              className="fa-solid fa-shield-halved text-accent text-lg shrink-0"
              aria-hidden="true"
            ></i>
            <span className="leading-relaxed">
              <strong className="text-ink font-semibold me-1.5">
                {isAr ? "تنويه طبي هام:" : "Important Clinical Notice:"}
              </strong>
              {t(rifqa.safety.text, locale)}
            </span>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section bg-bg-secondary border-t border-border">
        <div className="container max-w-3xl">
          <div className="section-header">
            <span className="eyebrow">
              {isAr ? "إجابات شائعة" : "Common Questions"}
            </span>
            <h2 className="section-title">
              {isAr ? (
                <>
                  الأسئلة
                  <br />
                  <em>الأكثر شيوعًا</em>
                </>
              ) : (
                <>
                  Frequently
                  <br />
                  <em>Asked Questions</em>
                </>
              )}
            </h2>
          </div>

          <div className="space-y-3">
            {allFaqs.map((item, i) => {
              const isOpen = openFaq === i;
              const panelId = `psych-faq-panel-${i}`;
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
                      className={`fa-solid fa-chevron-down text-accent text-xs transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""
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

      {/* PATIENT RATINGS & REVIEWS */}
      <DoctorReviewsSection doctorId="ebrahim" showForm />

      {/* FINAL ACTION / CONVERSION SECTION */}
      <section className="section py-16 bg-white text-center border-t border-border">
        <div className="container max-w-xl">
          <span className="eyebrow">
            {isAr ? "ابدأ خطوتك الأولى" : "Start Your Recovery"}
          </span>
          <h2 className="section-title text-2xl sm:text-4xl font-bold mb-3">
            {t(rifqa.cta.title, locale)}
          </h2>
          <p className="text-ink-3 text-sm sm:text-base mb-8 max-w-md mx-auto leading-relaxed">
            {t(rifqa.cta.text, locale)}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3.5">
            <Link href="/book?specialty=psychiatry" className="btn btn-primary btn-large">
              <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
              {isAr ? "احجز استشارتك الآن" : "Book Your Consultation"}
            </Link>
            <a href={contact.phoneHrefEbrahim} className="btn btn-outline btn-large">
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              <span dir="ltr">{contact.phoneDisplayEbrahim}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
