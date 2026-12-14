"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";

/**
 * Fixed 2px reading progress bar pinned directly beneath the 64px sticky Header.
 * Writes transform: scaleX() and aria-valuenow directly to DOM refs inside rAF
 * so scroll tracking incurs zero React re-renders and zero layout reflow.
 */
export function ReadingProgressBar() {
  const { dict } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const updateProgress = () => {
      frameId = null;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (trackRef.current) {
        trackRef.current.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
      }
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      role="progressbar"
      aria-label={dict.caseStudy.readingProgressLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="pointer-events-none fixed left-0 right-0 top-16 z-30 h-[2px] bg-hairline/70"
    >
      <div
        ref={fillRef}
        className="h-full w-full origin-left bg-accent will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
