"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { milestones } from "@/data/profile";

export function JourneySection() {
  const { locale, dict } = useLocale();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="max-w-[60ch] space-y-3 pb-10">
        <h2 id="journey-heading" className="text-section-heading text-ink">
          {dict.journey.heading}
        </h2>
        <p className="text-body-scale text-ink-secondary">{dict.journey.intro}</p>
      </div>

      {/* Vertical timeline with continuous rail and soft elevated milestone cards */}
      <ol className="relative ml-2 space-y-6 border-l-2 border-hairline pl-7 sm:ml-3 sm:pl-9">
        {milestones.map((item, index) => {
          const isLatest = index === 0;
          return (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[35px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full sm:-left-[43px] ${
                  isLatest
                    ? "bg-accent ring-4 ring-accent/20"
                    : "border-2 border-hairline-strong bg-elevated"
                }`}
              />

              <MotionReveal delay={index * 0.05}>
                <div className="rounded-2xl border border-hairline bg-elevated p-5 shadow-xs transition-colors duration-150 hover:border-hairline-strong sm:p-6">
                  <div className="flex flex-wrap items-center gap-2.5 pb-2.5">
                    <span className="rounded-full bg-surface px-3 py-0.5 text-[13px] font-medium text-ink-secondary tabular-nums-strict">
                      {item.period[locale]}
                    </span>
                    <span className="text-[13px] font-medium text-ink-muted">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                    {item.title[locale]}
                  </h3>

                  <p className="mt-2 max-w-[66ch] text-body-scale text-ink-secondary">
                    {item.description[locale]}
                  </p>
                </div>
              </MotionReveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
