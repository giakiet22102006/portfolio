"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { ArrowDownRight } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/data/profile";
import type { Locale } from "@/types/portfolio";

interface HeroStageProps {
  portraitSrc: string;
  isRealPortrait: boolean;
}

const PHRASE_ROTATION_MS = 3600;
const PARALLAX_MAX_X = 8;
const PARALLAX_MAX_Y = 6;

export function HeroStage({ portraitSrc, isRealPortrait }: HeroStageProps) {
  const { locale, dict } = useLocale();
  const underlineGradientId = useId();

  // Pair index with locale so switching VI <-> EN resets synchronously to [0]
  // without cascading effects, keeping initial render and E2E assertions deterministic.
  const [phraseState, setPhraseState] = useState<{ locale: Locale; index: number }>({
    locale,
    index: 0,
  });
  const [headingPaused, setHeadingPaused] = useState(false);

  const cadStageRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const targetOffsetRef = useRef({ x: 0, y: 0 });
  const prefersReducedMotionRef = useRef(false);

  const accents = dict.hero.headlineAccents;
  const activeIndex =
    phraseState.locale === locale ? phraseState.index % accents.length : 0;
  const activeAccent = accents[activeIndex] ?? dict.hero.headlineAccent;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mediaQuery.matches;

    let timerId: number | null = null;

    const stopRotation = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const startRotation = () => {
      stopRotation();
      if (
        prefersReducedMotionRef.current ||
        headingPaused ||
        document.visibilityState !== "visible"
      ) {
        return;
      }
      timerId = window.setInterval(() => {
        setPhraseState((prev) => ({
          locale,
          index: prev.locale === locale ? (prev.index + 1) % accents.length : 1,
        }));
      }, PHRASE_ROTATION_MS);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = event.matches;
      if (event.matches) {
        stopRotation();
        setPhraseState({ locale, index: 0 });
        if (cadStageRef.current) {
          cadStageRef.current.style.setProperty("--px", "0px");
          cadStageRef.current.style.setProperty("--py", "0px");
        }
      } else {
        startRotation();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startRotation();
      } else {
        stopRotation();
      }
    };

    startRotation();
    mediaQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopRotation();
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [accents.length, headingPaused, locale]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handleCadPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotionRef.current) {
      return;
    }
    const stage = cadStageRef.current;
    if (!stage) {
      return;
    }

    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    targetOffsetRef.current = {
      x: nx * PARALLAX_MAX_X,
      y: ny * PARALLAX_MAX_Y,
    };

    if (rafIdRef.current === null) {
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        const node = cadStageRef.current;
        if (!node) {
          return;
        }
        node.style.setProperty("--px", `${targetOffsetRef.current.x.toFixed(2)}px`);
        node.style.setProperty("--py", `${targetOffsetRef.current.y.toFixed(2)}px`);
      });
    }
  };

  const handleCadPointerLeave = () => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    const stage = cadStageRef.current;
    if (stage) {
      stage.style.setProperty("--px", "0px");
      stage.style.setProperty("--py", "0px");
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="hero-atmosphere-mesh pointer-events-none absolute inset-0 -z-20"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-[1160px] px-6 pb-14 pt-8 sm:px-10 sm:pt-12 lg:pb-20 lg:pt-14">
        {/* Seamless 2-column product-grade Hero composition */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Emerald availability pill + Kinetic headline + narrative + CTAs */}
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-accent-emerald/25 bg-accent-emerald-soft px-3.5 py-1.5 text-[13px] leading-snug font-medium text-accent-emerald shadow-2xs sm:rounded-full">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
              </span>
              <span>{dict.hero.availability}</span>
            </div>

            {/* Grid-stacked ghost sizers lock headline height across all rotating accents (0px CLS) */}
            <div className="grid items-start">
              {accents.map((accent) => (
                <div
                  key={`sizer-${locale}-${accent}`}
                  aria-hidden="true"
                  className="text-hero pointer-events-none invisible max-w-[19ch] select-none [grid-area:1/1]"
                >
                  {dict.hero.headlinePrefix}{" "}
                  <span className="inline-block max-w-full pb-1 align-baseline">
                    {accent}
                  </span>{" "}
                  {dict.hero.headlineSuffix}
                </div>
              ))}

              <h1
                id="hero-heading"
                onMouseEnter={() => setHeadingPaused(true)}
                onMouseLeave={() => setHeadingPaused(false)}
                onFocus={() => setHeadingPaused(true)}
                onBlur={() => setHeadingPaused(false)}
                className="text-hero max-w-[19ch] text-ink [grid-area:1/1]"
              >
                {dict.hero.headlinePrefix}{" "}
                <span className="relative inline-block max-w-full pb-1 align-baseline text-accent">
                  <span
                    key={`${locale}-${activeIndex}`}
                    className="pf-word-swap inline-block"
                  >
                    {activeAccent}
                  </span>
                  <svg
                    key={`underline-${locale}-${activeIndex}`}
                    viewBox="0 0 240 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 h-[8px] w-full"
                  >
                    <defs>
                      <linearGradient
                        id={underlineGradientId}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="var(--accent)" />
                        <stop offset="100%" stopColor="var(--accent-sky)" />
                      </linearGradient>
                    </defs>
                    <path
                      className="pf-scribble-path"
                      d="M3 8.8C60 2.6 152 2.4 237 8"
                      stroke={`url(#${underlineGradientId})`}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                {dict.hero.headlineSuffix}
              </h1>
            </div>

            <p className="text-body-scale max-w-[52ch] text-ink-secondary">
              {dict.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 sm:gap-5">
              <a
                href="#work"
                className="group spring-control inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-meta-scale font-medium text-accent-ink shadow-xs hover:bg-accent-hover"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>

              <CopyEmailButton
                email={profile.email}
                label={dict.hero.secondaryLink}
                copiedLabel={dict.contact.copiedEmail}
                variant="subtle"
              />
            </div>
          </div>

          {/* Right: CAD blueprint framed portrait gallery card + rAF micro-parallax */}
          <figure className="mx-auto w-full max-w-[376px] lg:col-span-5 lg:ml-auto lg:mr-0">
            <div
              ref={cadStageRef}
              onPointerMove={handleCadPointerMove}
              onPointerLeave={handleCadPointerLeave}
              className="pf-cad-stage relative p-2"
            >
              {/* Four CAD corner registration brackets aligned with GitHub Blueprint banner */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 border-l-2 border-t-2 border-accent/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 border-r-2 border-t-2 border-accent/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-accent/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 border-accent/80"
              />

              {/* Desktop-only CAD floating telemetry pills (counter-parallax layers) */}
              <div
                aria-hidden="true"
                className="pf-parallax-pill-a pointer-events-none absolute -right-2 top-11 z-10 hidden items-center gap-2 rounded-full border border-hairline bg-elevated/95 px-3 py-1.5 text-[12px] font-semibold text-ink shadow-sm backdrop-blur-sm tabular-nums-strict sm:flex lg:-right-4"
              >
                <span className="h-2 w-2 rounded-full bg-accent-emerald" />
                <span>{dict.hero.floatingMetricTests}</span>
              </div>

              <div
                aria-hidden="true"
                className="pf-parallax-pill-b pointer-events-none absolute -left-2 bottom-14 z-10 hidden items-center gap-2 rounded-full border border-hairline bg-elevated/95 px-3 py-1.5 text-[12px] font-semibold text-ink shadow-sm backdrop-blur-sm tabular-nums-strict sm:flex lg:-left-4"
              >
                <span className="h-2 w-2 rounded-full bg-accent-sky" />
                <span>{dict.hero.floatingMetricLatency}</span>
              </div>

              <div className="pf-parallax-card group case-study-frame overflow-hidden rounded-2xl border border-hairline bg-elevated p-2.5">
                <div className="flex items-center justify-between gap-2 px-1.5 pb-2 pt-0.5 text-[11px] font-medium tracking-[0.05em] text-ink-muted tabular-nums-strict">
                  <span>FIG. 01 · 2026</span>
                  <span className="text-accent-sky">10.85°N 106.77°E</span>
                </div>

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
                  {isRealPortrait ? (
                    <Image
                      src={portraitSrc}
                      alt={profile.portrait.alt[locale]}
                      fill
                      priority
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 360px, 90vw"
                      className="media-zoom object-cover object-top"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={profile.portrait.alt[locale]}
                      className="flex h-full w-full flex-col justify-between bg-surface p-5 text-ink"
                    >
                      <div className="flex items-center justify-between border-b border-hairline pb-3 text-[13px] text-ink-muted">
                        <span>4:5</span>
                        <span>HCMUTE K24</span>
                      </div>

                      <div className="flex flex-col items-center justify-center py-6">
                        <svg
                          viewBox="0 0 180 180"
                          fill="none"
                          aria-hidden="true"
                          className="h-36 w-36 text-ink"
                        >
                          <circle
                            cx="90"
                            cy="64"
                            r="30"
                            stroke="currentColor"
                            strokeOpacity="0.28"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M36 164C42 126 62 108 90 108C118 108 138 126 144 164"
                            stroke="currentColor"
                            strokeOpacity="0.28"
                            strokeWidth="1.5"
                          />
                          <circle cx="90" cy="64" r="3.5" fill="var(--accent)" />
                        </svg>
                      </div>

                      <div className="border-t border-hairline pt-3 text-center">
                        <p className="text-section-heading font-semibold tracking-[-0.02em] text-ink">
                          NGK
                        </p>
                        <p className="mt-0.5 text-[13px] text-ink-muted">
                          public/images/portrait.webp
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <figcaption className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-1.5 pb-1 pt-3 text-[12.5px] text-ink-muted">
                  <span className="font-medium text-ink-secondary">
                    {profile.portrait.caption[locale]}
                  </span>
                  <span className="shrink-0 text-[12px] text-ink-muted">
                    {profile.handle}
                  </span>
                </figcaption>
              </div>
            </div>
          </figure>
        </div>

        {/* Soft elevated 3-card grounding strip with tri-tone semantic micro-indicators */}
        <dl className="mt-10 grid grid-cols-1 gap-4 text-pretty sm:grid-cols-3 lg:mt-14">
          <div className="rounded-2xl border border-hairline bg-elevated/90 px-5 py-4 shadow-xs">
            <dt className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-sky"
              />
              <span>{dict.hero.educationLabel}</span>
            </dt>
            <dd className="mt-1.5 text-meta-scale font-semibold text-ink">
              {dict.hero.educationValue}
            </dd>
            <dd className="mt-0.5 text-[13px] text-ink-muted">
              {profile.location[locale]}
            </dd>
          </div>

          <div className="rounded-2xl border border-hairline bg-elevated/90 px-5 py-4 shadow-xs">
            <dt className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent-emerald"
              />
              <span>{dict.hero.verificationLabel}</span>
            </dt>
            <dd className="mt-1.5 text-meta-scale font-semibold text-ink tabular-nums-strict">
              {dict.hero.verificationValue}
            </dd>
            <dd className="mt-0.5 text-[13px] text-ink-muted">
              {dict.hero.verificationNote}
            </dd>
          </div>

          <div className="rounded-2xl border border-hairline bg-elevated/90 px-5 py-4 shadow-xs">
            <dt className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>{dict.work.roleLabel}</span>
            </dt>
            <dd className="mt-1.5 text-meta-scale font-semibold text-ink">
              {profile.role[locale]}
            </dd>
            <dd className="mt-0.5 text-[13px] text-ink-muted">
              Next.js · TypeScript · PostgreSQL · MongoDB
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
