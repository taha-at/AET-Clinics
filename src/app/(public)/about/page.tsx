"use client";

import Link from "next/link";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { contact, doctors } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { about as a, doctorsI18n, t } from "@/lib/i18n";

export default function About() {
  const { locale, isAr } = useLocale();

  return (
    <main id="main-content" className="pt-[var(--nav-height)] min-h-screen bg-bg">
      {/* HEADER SECTION */}
      <section className="section bg-bg-secondary border-b border-border text-center">
        <div className="container">
          <SectionHeader
            eyebrow={t(a.headerEyebrow, locale)}
            title={[t(a.headerTitle1, locale), t(a.headerTitle2, locale)]}
            description={t(a.headerDesc, locale)}
          />
        </div>
      </section>

      {/* DOCTORS SECTION */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow={t(a.doctorsEyebrow, locale)}
            title={[t(a.doctorsTitle1, locale), t(a.doctorsTitle2, locale)]}
            description={t(a.doctorsDesc, locale)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {doctors.map((doctor, idx) => {
              const docI18n = doctorsI18n[idx];
              const docName = docI18n ? t(docI18n.name, locale) : doctor.name;
              const docTitle = docI18n ? t(docI18n.title, locale) : doctor.title;
              const docBio = docI18n ? t(docI18n.bio, locale) : doctor.bio;
              const specialtyParam =
                doctor.id === "ebrahim" ? "psychiatry" : "neurosurgery";

              return (
                <Reveal key={doctor.name} delay={idx * 80}>
                  <div className="service-card items-center text-center p-6 sm:p-8">
                    <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-accent/20 flex items-center justify-center text-4xl text-accent mb-6 shadow-sm relative bg-sky-50">
                      {doctor.image ? (
                        <Image
                          src={doctor.image}
                          alt={docName}
                          fill
                          className="object-cover object-top"
                          sizes="112px"
                        />
                      ) : (
                        <i className="fa-solid fa-user-doctor" aria-hidden="true"></i>
                      )}
                    </div>
                    <h3 className="service-title text-xl sm:text-2xl mb-1">
                      {docName}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-sky-100/70 text-accent font-semibold text-xs rounded-full uppercase tracking-wider mb-4">
                      {docTitle}
                    </span>
                    <p className="service-desc text-center mb-6 leading-relaxed">
                      {docBio}
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center w-full mt-auto">
                      <Link
                        href={doctor.specialtySlug}
                        className="btn btn-outline text-sm"
                      >
                        {t(a.viewDepartment, locale)}
                      </Link>
                      <Link
                        href={`/book?specialty=${specialtyParam}`}
                        className="btn btn-primary text-sm"
                      >
                        {t(a.bookConsultation, locale)}
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLINIC VALUES & STATS */}
      <section className="py-12 bg-sky-900 text-white">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-sky-300 mb-1">
                25+
              </p>
              <p className="text-xs sm:text-sm text-sky-100">
                {t(a.yearsExp, locale)}
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-sky-300 mb-1">
                {isAr ? "ثنائي" : "Dual"}
              </p>
              <p className="text-xs sm:text-sm text-sky-100">
                {t(a.integratedSpecialties, locale)}
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-sky-300 mb-1">
                {isAr ? "١٠٠٪" : "100%"}
              </p>
              <p className="text-xs sm:text-sm text-sky-100">
                {t(a.confidentialCare, locale)}
              </p>
            </div>
            <div className="p-4">
              <p className="text-3xl sm:text-4xl font-serif font-bold text-sky-300 mb-1">
                {isAr ? "٢٤/٧" : "24/7"}
              </p>
              <p className="text-xs sm:text-sm text-sky-100">
                {t(a.coordinatorSupport, locale)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLINIC HISTORY */}
      <section className="section bg-bg-secondary border-b border-border">
        <div className="container about-grid">
          <div className="about-image-wrapper relative min-h-[380px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src="/images/aet-clinic-facility.jpg"
              alt={t(a.facilityName, locale)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-7 text-white">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 self-start">
                {t(a.facilityName, locale)}
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif mb-1 text-white">
                {isAr
                  ? "أعلى معايير الرعاية والخصوصية"
                  : "Modern Suites & Patient Privacy"}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {t(a.facilityDesc, locale)}
              </p>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">{t(a.storyEyebrow, locale)}</span>
            <h2 className="section-title">
              {t(a.storyTitle1, locale)}
              <br />
              <em>{t(a.storyTitle2, locale)}</em>
            </h2>
            <p className="about-text">{t(a.storyP1, locale)}</p>
            <p className="about-text">{t(a.storyP2, locale)}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-primary">
                {t(a.scheduleVisit, locale)}
                <i
                  className={`fa-solid ${isAr ? "fa-arrow-left" : "fa-arrow-right"}`}
                  aria-hidden="true"
                ></i>
              </Link>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <i className="fa-solid fa-location-dot text-accent" aria-hidden="true"></i>
                {isAr ? "خريطة الشيخ زايد" : "Sheikh Zayed Map"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
