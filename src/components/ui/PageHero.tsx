"use client";

import Link from "next/link";
import Image from "next/image";
import { contact } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";

interface PageHeroProps {
  eyebrow: string;
  /** Heading split across two lines; the second line renders in the italic accent style. */
  title: [string, string];
  description: string;
  /** CTA link; defaults to the booking page. */
  ctaHref?: string;
  ctaLabel?: string;
  whatsappHref?: string;
  icon?: string;
  imageSrc?: string;
  imageAlt?: string;
  suiteBadge?: string;
  suiteTitle?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  ctaHref = "/book",
  ctaLabel,
  whatsappHref = contact.whatsappAhmed,
  icon,
  imageSrc,
  imageAlt,
  suiteBadge,
  suiteTitle,
}: PageHeroProps) {
  const { isAr } = useLocale();

  const resolvedCtaLabel =
    ctaLabel ?? (isAr ? "حجز استشارة" : "Book Consultation");

  return (
    <section className="section bg-bg-secondary border-b border-border">
      <div className="container about-grid">
        <div className="about-content">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-title">
            {title[0]}
            <br />
            <em>{title[1]}</em>
          </h1>
          <p className="about-text">{description}</p>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            {ctaHref.startsWith("http") ? (
              <a
                href={ctaHref}
                className="btn btn-primary btn-large"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className="fa-regular fa-calendar-check"
                  aria-hidden="true"
                ></i>
                {resolvedCtaLabel}
              </a>
            ) : (
              <Link href={ctaHref} className="btn btn-primary btn-large">
                <i
                  className="fa-regular fa-calendar-check"
                  aria-hidden="true"
                ></i>
                {resolvedCtaLabel}
              </Link>
            )}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-large"
            >
              <i
                className="fa-brands fa-whatsapp text-emerald-600 text-lg"
                aria-hidden="true"
              ></i>
              {isAr ? "استفسارات واتساب" : "WhatsApp Inquiries"}
            </a>
          </div>
        </div>

        {imageSrc ? (
          <div className="about-image-wrapper relative min-h-[380px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-border shadow-md">
            <Image
              src={imageSrc}
              alt={imageAlt ?? title.join(" ")}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6 sm:p-7 text-white">
              {suiteBadge && (
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 self-start">
                  {suiteBadge}
                </span>
              )}
              {suiteTitle && (
                <h2 className="text-lg sm:text-xl font-bold font-serif mb-1 text-white">
                  {suiteTitle}
                </h2>
              )}
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {isAr
                  ? "أحدث تجهيزات التشخيص وجراحات العمود الفقري والمخ بالشيخ زايد."
                  : "Advanced diagnostic technology and private consulting suites in Sheikh Zayed."}
              </p>
            </div>
          </div>
        ) : (
          <div className="about-image-wrapper bg-gradient-to-br from-sky-50 to-slate-100 flex items-center justify-center p-8 rounded-3xl border border-border">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white shadow-xl shadow-sky-900/5 border border-sky-100 flex items-center justify-center text-4xl sm:text-5xl text-accent transition-transform duration-300 hover:scale-105">
              <i className={icon ?? "fa-solid fa-hospital"} aria-hidden="true"></i>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
