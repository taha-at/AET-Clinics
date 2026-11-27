"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "ar";

interface LocaleContextValue {
  locale: Locale;
  isAr: boolean;
  dir: "ltr" | "rtl";
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
}

const STORAGE_KEY = "aet-locale";
const listeners = new Set<() => void>();

function emitLocaleChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      emitLocaleChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): Locale {
  return "en";
}

function applyDocumentLocale(next: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = next;
  document.documentElement.setAttribute("data-lang", next);
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage quota/privacy mode errors
    }
    applyDocumentLocale(next);
    emitLocaleChange();
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getSnapshot();
    const next: Locale = current === "en" ? "ar" : "en";
    setLocale(next);
  }, [setLocale]);

  const value = useMemo(
    () => ({
      locale,
      isAr: locale === "ar",
      dir: (locale === "ar" ? "rtl" : "ltr") as "ltr" | "rtl",
      toggleLocale,
      setLocale,
    }),
    [locale, toggleLocale, setLocale],
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
