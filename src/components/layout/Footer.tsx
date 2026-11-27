"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, site, specialties } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { footer as f, nav, specialtiesI18n, t } from "@/lib/i18n";

function isClinicOpenInCairo(): boolean {
  try {
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: contact.openingHours.timezone,
      hour: "numeric",
      hour12: false,
    }).format(new Date());
    const hour = Number.parseInt(hourStr, 10);
    return (
      hour >= contact.openingHours.open && hour < contact.openingHours.close
    );
  } catch {
    return true;
  }
}

export default function Footer() {
  const { locale, isAr } = useLocale();
  const [clinicOpen, setClinicOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const updateStatus = () => setClinicOpen(isClinicOpenInCairo());
    const timer = window.setTimeout(updateStatus, 0);
    const interval = window.setInterval(updateStatus, 60000);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <Link href="/" className="nav-logo-text">
            {t(nav.brand, locale)}
          </Link>
          <p className="mt-3">{t(f.brandDesc, locale)}</p>

          {clinicOpen !== null && (
            <div className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full bg-white/8 border border-white/10 text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  clinicOpen ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                }`}
              />
              <span className="text-white/90 font-medium">
                {clinicOpen
                  ? isAr
                    ? "العيادة مفتوحة الآن (توقيت القاهرة)"
                    : "Open Now · Cairo Time"
                  : isAr
                    ? "ساعات العمل ١٠ ص – ٨ م · الحجز الإلكتروني متاح ٢٤/٧"
                    : "Closed Now (10 AM–8 PM) · 24/7 Online Booking"}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-5">
            {/* Dr. Ahmed Nageeb (Neurosurgery) */}
            <a
              href={contact.whatsappAhmed}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-2.5 rounded-full bg-emerald-600/25 hover:bg-emerald-600 text-emerald-300 hover:text-white flex items-center gap-1.5 transition-colors text-xs font-medium"
              title={
                isAr
                  ? "واتساب د. أحمد نجيب طه"
                  : "WhatsApp Dr. Ahmed Nageeb"
              }
              aria-label="WhatsApp Dr. Ahmed Nageeb"
            >
              <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true"></i>
              <span>{isAr ? "واتساب د. أحمد" : "WhatsApp Dr. Ahmed"}</span>
            </a>
            <a
              href={contact.phoneHrefAhmed}
              className="h-8 px-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors text-xs font-mono"
              dir="ltr"
              title={
                isAr ? "اتصال د. أحمد نجيب طه" : "Call Dr. Ahmed Nageeb"
              }
              aria-label="Call Dr. Ahmed Nageeb"
            >
              <i className="fa-solid fa-phone text-[10px]" aria-hidden="true"></i>
              <span>{contact.phoneDisplayAhmed}</span>
            </a>

            {/* Dr. Ebrahim Taha (Psychiatry) */}
            <a
              href={contact.whatsappEbrahim}
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 px-2.5 rounded-full bg-sky-600/25 hover:bg-sky-600 text-sky-300 hover:text-white flex items-center gap-1.5 transition-colors text-xs font-medium"
              title={
                isAr ? "واتساب د. إبراهيم طه" : "WhatsApp Dr. Ebrahim Taha"
              }
              aria-label="WhatsApp Dr. Ebrahim Taha"
            >
              <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true"></i>
              <span>{isAr ? "واتساب د. إبراهيم" : "WhatsApp Dr. Ebrahim"}</span>
            </a>
            <a
              href={contact.phoneHrefEbrahim}
              className="h-8 px-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors text-xs font-mono"
              dir="ltr"
              title={isAr ? "اتصال د. إبراهيم طه" : "Call Dr. Ebrahim Taha"}
              aria-label="Call Dr. Ebrahim Taha"
            >
              <i className="fa-solid fa-phone text-[10px]" aria-hidden="true"></i>
              <span>{contact.phoneDisplayEbrahim}</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contact.email}`}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-xs"
              aria-label="Email"
              title={contact.email}
            >
              <i className="fa-solid fa-envelope text-xs" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        {/* Clinical Services */}
        <div className="footer-links">
          <h4>{t(f.departments, locale)}</h4>
          <ul>
            {specialties.map((specialty) => {
              const i18nKey = specialty.slug as keyof typeof specialtiesI18n;
              const label = specialtiesI18n[i18nKey]
                ? t(specialtiesI18n[i18nKey].name, locale)
                : specialty.name;
              return (
                <li key={specialty.slug}>
                  <Link href={`/${specialty.slug}`}>{label}</Link>
                </li>
              );
            })}
            <li>
              <Link href="/#navigator">
                {isAr ? "دليل الأعراض واختيار القسم" : "Symptom & Care Navigator"}
              </Link>
            </li>
            <li>
              <Link href="/book">{t(f.bookAppointment, locale)}</Link>
            </li>
            <li>
              <Link href="/about">{t(f.aboutAET, locale)}</Link>
            </li>
          </ul>
        </div>

        {/* Contact & Hours */}
        <div className="footer-contact">
          <h4>{t(f.clinicContact, locale)}</h4>
          <p>
            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline decoration-white/25 underline-offset-4"
            >
              {isAr ? contact.addressAr : contact.address}
            </a>
          </p>
          <p>
            <i className="fa-solid fa-phone" aria-hidden="true"></i>
            <span className="text-white/60 text-xs me-1.5">
              {isAr ? "جراحة الأعصاب:" : "Neurosurgery:"}
            </span>
            <a
              href={contact.phoneHrefAhmed}
              className="hover:text-white transition-colors"
              dir="ltr"
            >
              {contact.phoneDisplayAhmed}
            </a>
            <a
              href={contact.whatsappAhmed}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 ms-2 text-sm inline-flex items-center"
              title={
                isAr
                  ? "واتساب د. أحمد نجيب طه"
                  : "WhatsApp Dr. Ahmed Nageeb"
              }
              aria-label="WhatsApp Dr. Ahmed Nageeb"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            </a>
          </p>
          <p>
            <i className="fa-solid fa-phone" aria-hidden="true"></i>
            <span className="text-white/60 text-xs me-1.5">
              {isAr ? "الطب النفسي:" : "Psychiatry:"}
            </span>
            <a
              href={contact.phoneHrefEbrahim}
              className="hover:text-white transition-colors"
              dir="ltr"
            >
              {contact.phoneDisplayEbrahim}
            </a>
            <a
              href={contact.whatsappEbrahim}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 ms-2 text-sm inline-flex items-center"
              title={
                isAr ? "واتساب د. إبراهيم طه" : "WhatsApp Dr. Ebrahim Taha"
              }
              aria-label="WhatsApp Dr. Ebrahim Taha"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            </a>
          </p>
          <p>
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-white transition-colors"
            >
              {contact.email}
            </a>
          </p>
          <p className="text-xs text-white/50 pt-1">
            <i className="fa-regular fa-clock" aria-hidden="true"></i>{" "}
            {t(f.hours, locale)}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            &copy; 2026 {site.name}. {t(f.rights, locale)}
          </p>
          <div className="flex items-center gap-4 text-xs text-white/50">
            <Link href="/about" className="hover:text-white transition-colors">
              {t(f.aboutAET, locale)}
            </Link>
            <span>·</span>
            <Link
              href="/dashboard/doctor"
              className="hover:text-white transition-colors"
            >
              {t(f.physicianPortal, locale)}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
