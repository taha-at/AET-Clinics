"use client";

import { useEffect, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Progressive scroll-reveal container that avoids synchronous setState inside effects.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: RevealProps) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (visible) return;

    const fallbackTimer = window.setTimeout(() => {
      setVisible(true);
    }, 450 + delay);

    if (!ref || typeof IntersectionObserver === "undefined") {
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
          window.clearTimeout(fallbackTimer);
        }
      },
      { threshold: 0.05, rootMargin: "60px 0px 0px 0px" },
    );

    observer.observe(ref);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [ref, delay, visible]);

  return (
    <div
      ref={setRef}
      className={`rq-reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

