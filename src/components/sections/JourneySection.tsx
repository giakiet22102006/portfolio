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

      <div>
        {milestones.map((item, index) => (
          <MotionReveal key={item.id} delay={index * 0.04}>
            <div className="grid grid-cols-1 gap-3 border-t border-hairline py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
              <div className="font-mono text-meta-scale text-ink-muted tabular-nums-strict">
                {item.period[locale]}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-body-scale font-semibold text-ink">
                    {item.title[locale]}
                  </h3>
                  <span className="font-mono text-meta-scale text-ink-muted">
                    {item.organization}
                  </span>
                </div>
                <p className="text-body-scale max-w-[62ch] text-ink-secondary">
                  {item.description[locale]}
                </p>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
