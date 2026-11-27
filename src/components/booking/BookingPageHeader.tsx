"use client";

import { useLocale } from "@/lib/locale-context";
import { booking as b, t } from "@/lib/i18n";

export default function BookingPageHeader() {
  const { locale } = useLocale();

  return (
    <div className="text-center mb-10">
      <span className="eyebrow">{t(b.eyebrow, locale)}</span>
      <h1 className="section-title">
        {t(b.title1, locale)}
        <br />
        <em>{t(b.title2, locale)}</em>
      </h1>
      <p className="section-description mx-auto">
        {t(b.desc, locale)}
      </p>
    </div>
  );
}
