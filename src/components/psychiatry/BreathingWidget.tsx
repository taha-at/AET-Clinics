"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { rifqa, t } from "@/lib/rifqa";

const PHASE_DURATION_SEC = 4;
const TOTAL_PHASES = 3;

export default function BreathingWidget() {
  const { locale, isAr } = useLocale();
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const phaseIndex = Math.floor(tick / PHASE_DURATION_SEC) % TOTAL_PHASES;
  const secondsInPhase = PHASE_DURATION_SEC - (tick % PHASE_DURATION_SEC);
  const completedCycles = Math.floor(tick / (PHASE_DURATION_SEC * TOTAL_PHASES));
  const phases = rifqa.breathe.phases[locale];
  const currentPhaseLabel = running ? phases[phaseIndex] : t(rifqa.breathe.label, locale);

  return (
    <div className="rq-breathe-card text-center">
      <span className="eyebrow">{isAr ? "تهدئة فورية" : "Guided Grounding"}</span>
      <h3 className="text-lg sm:text-xl font-serif font-bold text-ink">
        {isAr ? "تمرين تنفّس ٤-٤-٤" : "4-4-4 Calm Breathing"}
      </h3>

      <div className="rq-breathe-container">
        <div className="rq-breathe">
          <div className="rq-breathe-ring rq-breathe-ring--outer" />
          <div
            className="rq-breathe-ring rq-breathe-ring--breath"
            style={{
              animationPlayState: running ? "running" : "paused",
            }}
          />
          <div className="rq-breathe-label">
            <div className="flex flex-col items-center">
              <span>{currentPhaseLabel}</span>
              {running && (
                <span className="text-xs font-medium text-white/90 mt-0.5">
                  {secondsInPhase}
                  {isAr ? " ث" : "s"}
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="rq-breathe-note">{t(rifqa.breathe.note, locale)}</p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="btn btn-primary text-xs px-4 py-2"
          >
            <i
              className={`fa-solid ${running ? "fa-pause" : "fa-play"}`}
              aria-hidden="true"
            ></i>
            {running
              ? isAr
                ? "إيقاف مؤقت"
                : "Pause"
              : isAr
                ? "ابدأ التمرين"
                : "Start Breathing"}
          </button>

          {tick > 0 && (
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setTick(0);
              }}
              className="btn btn-outline text-xs px-4 py-2"
            >
              <i className="fa-solid fa-rotate-left" aria-hidden="true"></i>
              {isAr ? "إعادة" : "Reset"}
            </button>
          )}
        </div>

        {completedCycles > 0 && (
          <p className="text-xs font-semibold text-accent mt-3">
            {isAr
              ? `أكملت ${completedCycles} دورة تنفس هادئة`
              : `Completed ${completedCycles} calm ${completedCycles === 1 ? "cycle" : "cycles"}`}
          </p>
        )}
      </div>
    </div>
  );
}

