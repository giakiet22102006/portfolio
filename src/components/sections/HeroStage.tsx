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
      <div className="mx-auto max-w-[1160px] px-6 pb-16 pt-8 sm:px-10 sm:pt-10 lg:pb-24 lg:pt-12">
      {/* Monumental full-width editorial headline (exempt from 3-size body scale) */}
      <h1 id="hero-heading" className="text-hero max-w-[24ch] text-ink">
        {dict.hero.headlinePrefix}{" "}
        <span className="text-accent underline decoration-accent/35 decoration-2 underline-offset-[6px]">
          {dict.hero.headlineAccent}
        </span>{" "}
        {dict.hero.headlineSuffix}
      </h1>

      {/* Architectural 1px Swiss hairline dividing display headline from grid stage */}
      <div className="mt-8 grid grid-cols-1 gap-8 border-t border-hairline pt-7 lg:mt-10 lg:grid-cols-12 lg:gap-12 lg:pt-8">
        {/* Left narrative + primary action + grounded metadata */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-8">
          <div className="space-y-6">
            <p className="text-body-scale max-w-[54ch] text-ink-secondary">
              {dict.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="group inline-flex h-11 items-center gap-2 rounded-[6px] bg-accent px-5 text-meta-scale font-medium text-accent-ink transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  strokeWidth={1.5}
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

          <dl className="grid grid-cols-1 gap-5 border-t border-hairline pt-6 text-pretty sm:grid-cols-3">
            <div>
              <dt className="text-meta-scale text-ink-muted">{dict.hero.locationLabel}</dt>
              <dd className="mt-1 text-meta-scale font-medium text-ink">
                {profile.university[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-meta-scale text-ink-muted">{dict.hero.verificationLabel}</dt>
              <dd className="mt-1 font-mono text-meta-scale font-medium text-ink tabular-nums-strict">
                {dict.hero.verificationValue}
              </dd>
              <dd className="mt-0.5 text-meta-scale text-ink-muted">
                {dict.hero.verificationNote}
              </dd>
            </div>
            <div>
              <dt className="text-meta-scale text-ink-muted">{profile.role[locale]}</dt>
              <dd className="mt-1 flex items-start gap-2 text-meta-scale font-medium text-ink">
                <span className="relative mt-1.5 flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>{dict.hero.availability}</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right natural portrait stage */}
        <figure className="mx-auto w-full max-w-[340px] lg:col-span-4 lg:ml-auto lg:mr-0">
          <div className="group overflow-hidden rounded-[10px] border border-hairline bg-surface p-2 transition-colors duration-200 hover:border-hairline-strong">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-canvas">
              {isRealPortrait ? (
                <Image
                  src={portraitSrc}
                  alt={profile.portrait.alt[locale]}
                  fill
                  priority
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 340px, 90vw"
                  className="media-zoom object-cover object-top"
                />
              ) : (
                <div
                  role="img"
                  aria-label={profile.portrait.alt[locale]}
                  className="flex h-full w-full flex-col justify-between bg-surface p-5 text-ink"
                >
                  <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[13px] text-ink-muted">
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
                    <p className="mt-0.5 font-mono text-[13px] text-ink-muted">
                      public/images/portrait.webp
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-meta-scale text-ink-muted">
            <span>{profile.portrait.caption[locale]}</span>
            <span className="font-mono">{profile.handle}</span>
          </figcaption>
        </figure>
      </div>
      </div>
    </section>
  );
}
