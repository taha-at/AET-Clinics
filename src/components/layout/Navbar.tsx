"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/lib/site";
import { useLocale } from "@/lib/locale-context";
import { nav, t } from "@/lib/i18n";

const links = [
  { href: "/neurosurgery", key: "neurosurgery" as const },
  { href: "/psychiatry", key: "psychiatry" as const },
  { href: "/about", key: "about" as const },
  { href: "/book", key: "book" as const, emphasized: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, isAr, setLocale } = useLocale();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Department-aware contact line
  const isPsychiatryRoute = pathname.startsWith("/psychiatry");
  const activePhoneHref = isPsychiatryRoute
    ? contact.phoneHrefEbrahim
    : contact.phoneHrefAhmed;
  const activePhoneDisplay = isPsychiatryRoute
    ? contact.phoneDisplayEbrahim
    : contact.phoneDisplayAhmed;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll and allow Escape to close mobile menu
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {isAr ? "انتقل إلى المحتوى الرئيسي" : "Skip to main content"}
      </a>

      <header
        className={`site-nav ${scrolled ? "shadow-sm" : ""}`}
      >
        <Link href="/" className="nav-logo-text">
          {t(nav.brand, locale)}
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links-wrapper" aria-label="Main Navigation">
          <ul className="nav-links">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`nav-link ${isActive ? "is-active" : ""} ${
                      link.emphasized ? "text-accent font-bold" : ""
                    }`}
                  >
                    {t(nav.links[link.key], locale)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="nav-actions">
          <button
            type="button"
            className="locale-toggle-btn"
            onClick={() => setLocale(isAr ? "en" : "ar")}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
          >
            <i className="fa-solid fa-globe text-accent" aria-hidden="true"></i>
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>

          <a
            href={activePhoneHref}
            className="btn btn-outline"
            aria-label={`Call us at ${activePhoneDisplay}`}
          >
            <i className="fa-solid fa-phone" aria-hidden="true"></i>{" "}
            <span dir="ltr">{activePhoneDisplay}</span>
          </a>
          <Link href="/book" className="btn btn-primary">
            <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>{" "}
            {t(nav.bookNow, locale)}
          </Link>
        </div>

        {/* Mobile Quick Controls */}
        <div className="mobile-controls">
          <button
            type="button"
            className="locale-toggle-btn text-xs px-2.5 py-1.5"
            onClick={() => setLocale(isAr ? "en" : "ar")}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
          >
            {isAr ? "EN" : "عربي"}
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <i
              className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </header>

      {/* Mobile Backdrop & Drawer */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 top-[var(--nav-height)] bg-slate-950/35 backdrop-blur-[2px] z-[98]"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            className="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? "القائمة" : "Mobile Navigation"}
          >
            <ul className="mobile-nav-links">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`mobile-nav-link ${isActive ? "is-active" : ""}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {t(nav.links[link.key], locale)}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-nav-actions">
              <button
                type="button"
                className="btn btn-outline w-full"
                onClick={() => {
                  setLocale(isAr ? "en" : "ar");
                  setIsOpen(false);
                }}
              >
                <i className="fa-solid fa-globe" aria-hidden="true"></i>{" "}
                {isAr ? "Switch to English" : "التبديل إلى العربية"}
              </button>

              <a
                href={activePhoneHref}
                className="btn btn-outline w-full"
                onClick={() => setIsOpen(false)}
              >
                <i className="fa-solid fa-phone" aria-hidden="true"></i>{" "}
                <span dir="ltr">{activePhoneDisplay}</span>
              </a>
              <Link
                href="/book"
                className="btn btn-primary w-full"
                onClick={() => setIsOpen(false)}
              >
                <i
                  className="fa-regular fa-calendar-check"
                  aria-hidden="true"
                ></i>{" "}
                {t(nav.bookNow, locale)}
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
