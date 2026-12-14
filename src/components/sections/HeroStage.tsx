"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/data/profile";

interface HeroStageProps {
  portraitSrc: string;
  isRealPortrait: boolean;
}

export function HeroStage({ portraitSrc, isRealPortrait }: HeroStageProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-8 sm:px-10 sm:pt-12 lg:pb-24 lg:pt-14">
        {/* Seamless 2-column product-grade Hero composition */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Availability pill + Display headline + narrative + CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-hairline bg-elevated/90 px-3.5 py-1.5 text-[13px] leading-snug font-medium text-ink shadow-xs sm:rounded-full">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{dict.hero.availability}</span>
            </div>

            <h1 id="hero-heading" className="text-hero max-w-[18ch] text-ink">
              {dict.hero.headlinePrefix}{" "}
              <span className="text-accent underline decoration-accent/35 decoration-2 underline-offset-[6px]">
                {dict.hero.headlineAccent}
              </span>{" "}
              {dict.hero.headlineSuffix}
            </h1>

            <p className="text-body-scale max-w-[52ch] text-ink-secondary">
              {dict.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 sm:gap-5">
              <a
                href="#work"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-meta-scale font-medium text-accent-ink shadow-xs transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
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

          {/* Right: Soft elevated stage portrait gallery card */}
          <figure className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:ml-auto lg:mr-0">
            <div className="group case-study-frame overflow-hidden rounded-2xl border border-hairline bg-elevated p-2.5">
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
          </figure>
        </div>

        {/* Soft elevated 3-card grounding strip (replaces rigid ruled table) */}
        <dl className="mt-10 grid grid-cols-1 gap-4 text-pretty sm:grid-cols-3 lg:mt-14">
          <div className="rounded-2xl border border-hairline bg-elevated/85 px-5 py-4 shadow-xs">
            <dt className="text-[13px] font-medium text-ink-muted">
              {dict.hero.locationLabel}
            </dt>
            <dd className="mt-1.5 text-meta-scale font-semibold text-ink">
              {profile.university[locale]}
            </dd>
          </div>

          <div className="rounded-2xl border border-hairline bg-elevated/85 px-5 py-4 shadow-xs">
            <dt className="text-[13px] font-medium text-ink-muted">
              {dict.hero.verificationLabel}
            </dt>
            <dd className="mt-1.5 text-meta-scale font-semibold text-ink tabular-nums-strict">
              {dict.hero.verificationValue}
            </dd>
            <dd className="mt-0.5 text-[13px] text-ink-muted">
              {dict.hero.verificationNote}
            </dd>
          </div>

          <div className="rounded-2xl border border-hairline bg-elevated/85 px-5 py-4 shadow-xs">
            <dt className="text-[13px] font-medium text-ink-muted">
              {dict.work.roleLabel}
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
