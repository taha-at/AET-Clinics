"use client";

import Link from "next/link";
import Image from "next/image";
import { contact, specialties } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { home as h, specialtiesI18n, t } from "@/lib/i18n";
import SymptomNavigator from "@/components/home/SymptomNavigator";
import DoctorReviewsSection from "@/components/reviews/DoctorReviewsSection";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  const { locale, isAr } = useLocale();

  return (
    <main id="main-content">
      {/* HERO SECTION */}
      <section className="hero">
        <Image
          src="/images/aet-clinic-facility.jpg"
          alt={
            isAr
              ? "مرفق عيادات AET الطبية في مدينة الشيخ زايد"
              : "AET Clinics Medical Sanctuary in Sheikh Zayed City"
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span className="pulse-dot"></span> {t(h.heroEyebrow, locale)}
          </span>
          <h1 className="hero-title">
            {t(h.heroTitle1, locale)}
            <br />
            <em>{t(h.heroTitle2, locale)}</em>
          </h1>
          <p className="hero-subtitle">{t(h.heroSubtitle, locale)}</p>
          <div className="hero-buttons">
            <Link href="/book" className="btn btn-primary btn-large">
              <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>{" "}
              {t(h.bookConsultation, locale)}
            </Link>
            <Link
              href="#services"
              className="btn btn-outline btn-large btn-light"
            >
              {t(h.exploreDepartments, locale)}
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK TRUST BAR */}
      <section className="py-6 bg-white border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="px-3 py-2 rounded-xl md:rounded-none md:border-e md:border-border/70">
              <p className="text-sm font-bold text-ink">
                {t(h.trustBar.seniorConsultants, locale)}
              </p>
              <p className="text-xs text-ink-3">
                {t(h.trustBar.seniorConsultantsDesc, locale)}
              </p>
            </div>
            <div className="px-3 py-2 rounded-xl md:rounded-none md:border-e md:border-border/70">
              <p className="text-sm font-bold text-ink">
                {t(h.trustBar.dualPractice, locale)}
              </p>
              <p className="text-xs text-ink-3">
                {t(h.trustBar.dualPracticeDesc, locale)}
              </p>
            </div>
            <div className="px-3 py-2 rounded-xl md:rounded-none md:border-e md:border-border/70">
              <p className="text-sm font-bold text-ink">
                {t(h.trustBar.modernDiagnostic, locale)}
              </p>
              <p className="text-xs text-ink-3">
                {t(h.trustBar.modernDiagnosticDesc, locale)}
              </p>
            </div>
            <div className="px-3 py-2 rounded-xl md:rounded-none">
              <p className="text-sm font-bold text-ink">
                {t(h.trustBar.onlineInPerson, locale)}
              </p>
              <p className="text-xs text-ink-3">
                {t(h.trustBar.onlineInPersonDesc, locale)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{t(h.servicesEyebrow, locale)}</span>
            <h2 className="section-title">
              {t(h.servicesTitle1, locale)}
              <br />
              <em>{t(h.servicesTitle2, locale)}</em>
            </h2>
            <p className="section-description">{t(h.servicesDesc, locale)}</p>
          </div>
          <div className="services-grid">
            {specialties.map((specialty, idx) => {
              const i18nKey = specialty.slug as keyof typeof specialtiesI18n;
              const i18n = specialtiesI18n[i18nKey];
              return (
                <Reveal key={specialty.slug} delay={idx * 80}>
                  <div className="service-card">
                    <div className="service-icon">
                      <i className={specialty.icon} aria-hidden="true"></i>
                    </div>
                    <h3 className="service-title">
                      {i18n ? t(i18n.name, locale) : specialty.name}
                    </h3>
                    <p className="service-desc">
                      {i18n ? t(i18n.summary, locale) : specialty.summary}
                    </p>
                    <Link href={`/${specialty.slug}`} className="service-link">
                      {t(h.learnMore, locale)}
                      <i
                        className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SYMPTOM & DEPARTMENT NAVIGATOR */}
      <SymptomNavigator />

      {/* DR. EBRAHIM TAHA PSYCHIATRY HIGHLIGHT */}
      <section className="py-12 bg-gradient-to-r from-sky-50/80 via-white to-slate-50 border-b border-border">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 p-6 sm:p-10 bg-white rounded-3xl border border-border shadow-sm">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 max-w-2xl text-center sm:text-left rtl:sm:text-right">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-accent/25 shadow-md shrink-0 bg-slate-100">
                <Image
                  src="/images/dr-ebrahim-taha.jpg"
                  alt="Dr. Ebrahim Taha"
                  fill
                  className="object-cover object-top"
                  sizes="112px"
                />
              </div>
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 bg-sky-100/70 text-accent text-xs font-bold rounded-full uppercase tracking-wider">
                  {t(h.psychiatryEyebrow, locale)}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-ink">
                  {t(h.psychiatryHighlightTitle, locale)}
                </h2>
                <p className="text-ink-3 text-sm sm:text-base leading-relaxed">
                  {t(h.psychiatryHighlightDesc, locale)}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start rtl:sm:justify-start gap-4 text-xs font-semibold text-ink-2 pt-1">
                  <span className="flex items-center gap-1.5">
                    <i className="fa-solid fa-lock text-accent" aria-hidden="true"></i>{" "}
                    {t(h.psychiatryPrivate, locale)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="fa-solid fa-heart text-accent" aria-hidden="true"></i>{" "}
                    {t(h.psychiatryFamily, locale)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="fa-solid fa-video text-accent" aria-hidden="true"></i>{" "}
                    {t(h.psychiatryTelehealth, locale)}
                  </span>
                </div>
              </div>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Link href="/psychiatry" className="btn btn-primary">
                {t(h.meetDrEbrahim, locale)}
                <i
                  className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                  aria-hidden="true"
                ></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE DATABASE PATIENT RATINGS & REVIEWS */}
      <DoctorReviewsSection doctorId="all" limit={3} showForm={false} />

      {/* ABOUT PREVIEW SECTION */}
      <section id="about" className="section about-section">
        <div className="container about-grid">
          <div className="about-content">
            <span className="eyebrow">{t(h.aboutEyebrow, locale)}</span>
            <h2 className="section-title">
              {t(h.aboutTitle1, locale)}
              <br />
              <em>{t(h.aboutTitle2, locale)}</em>
            </h2>
            <p className="about-text">{t(h.aboutDesc, locale)}</p>
            <ul className="about-features mb-8">
              <li>
                <i
                  className="fa-solid fa-circle-check text-accent"
                  aria-hidden="true"
                ></i>
                {t(h.aboutFeature1, locale)}
              </li>
              <li>
                <i
                  className="fa-solid fa-circle-check text-accent"
                  aria-hidden="true"
                ></i>
                {t(h.aboutFeature2, locale)}
              </li>
              <li>
                <i
                  className="fa-solid fa-circle-check text-accent"
                  aria-hidden="true"
                ></i>
                {t(h.aboutFeature3, locale)}
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="btn btn-outline">
                {t(h.readOurStory, locale)}
                <i
                  className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                  aria-hidden="true"
                ></i>
              </Link>
              <a href={contact.phoneHref} className="btn btn-primary">
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                {t(h.speakWithClinic, locale)}
              </a>
            </div>
          </div>
          <div className="about-image-wrapper relative min-h-[380px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src="/images/aet-clinic-facility.jpg"
              alt={
                isAr
                  ? "مرفق عيادات AET في الشيخ زايد"
                  : "AET Clinics Sheikh Zayed Facility"
              }
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-7 text-white">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 self-start">
                {isAr ? "مرفق الشيخ زايد الطبي" : "Sheikh Zayed Facility"}
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif mb-1 text-white">
                {isAr
                  ? "أعلى معايير الخصوصية والتجهيزات الطبية"
                  : "Advanced Diagnostic & Clinical Care"}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {isAr
                  ? "أحدث التجهيزات والعيادات الخاصة لجراحة الأعصاب والطب النفسي."
                  : "State-of-the-art neurosurgical and psychiatric private consultation suites."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION & TELEHEALTH HUB */}
      <section className="section bg-white border-b border-border">
        <div className="container max-w-5xl">
          <div className="bg-slate-50 border border-border rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="eyebrow">{t(h.visitHub.eyebrow, locale)}</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-ink mb-3">
                {t(h.visitHub.title1, locale)}{" "}
                <em className="text-accent not-italic font-normal">
                  {t(h.visitHub.title2, locale)}
                </em>
              </h2>
              <p className="text-sm sm:text-base text-ink-3 leading-relaxed mb-5">
                {t(h.visitHub.desc, locale)}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline text-sm"
                >
                  <i className="fa-solid fa-location-dot text-accent" aria-hidden="true"></i>
                  {t(h.visitHub.directions, locale)}
                </a>
                <Link href="/book" className="btn btn-primary text-sm">
                  {t(h.bookConsultation, locale)}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-white border border-border flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-sky-50 text-accent flex items-center justify-center shrink-0">
                  <i className="fa-regular fa-clock" aria-hidden="true"></i>
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-3">
                    {t(h.visitHub.hoursLabel, locale)}
                  </p>
                  <p className="text-sm font-semibold text-ink mt-0.5">
                    {t(h.visitHub.hoursValue, locale)}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-border flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-sky-50 text-accent flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-brain" aria-hidden="true"></i>
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">
                    {isAr ? "قسم جراحة المخ والأعصاب" : "Neurosurgery — Dr. Ahmed Nageeb"}
                  </p>
                  <a
                    href={contact.phoneHrefAhmed}
                    className="text-sm text-accent font-semibold hover:underline"
                    dir="ltr"
                  >
                    {contact.phoneDisplayAhmed}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-border flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-sky-50 text-accent flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-user-doctor" aria-hidden="true"></i>
                </span>
                <div>
                  <p className="text-xs font-bold text-ink">
                    {isAr ? "قسم الطب النفسي" : "Psychiatry — Dr. Ebrahim Taha"}
                  </p>
                  <a
                    href={contact.phoneHrefEbrahim}
                    className="text-sm text-accent font-semibold hover:underline"
                    dir="ltr"
                  >
                    {contact.phoneDisplayEbrahim}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
