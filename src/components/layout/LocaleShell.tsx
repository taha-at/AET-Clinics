"use client";

import { useLocale } from "@/lib/locale-context";
import { useLayoutEffect, type ReactNode } from "react";

/**
 * Client wrapper that keeps `dir`, `lang`, and `data-lang` synchronized
 * on <html> whenever the locale changes or during dev StrictMode remounts.
 */
export default function LocaleShell({ children }: { children: ReactNode }) {
  const { dir, locale } = useLocale();

  useLayoutEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    document.documentElement.setAttribute("data-lang", locale);
  }, [dir, locale]);

  return <>{children}</>;
}
