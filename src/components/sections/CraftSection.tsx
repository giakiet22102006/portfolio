"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { skillGroups } from "@/data/profile";

export function CraftSection() {
  const { locale, dict } = useLocale();

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="max-w-[60ch] space-y-3 pb-10">
        <h2 id="craft-heading" className="text-section-heading text-ink">
          {dict.craft.heading}
        </h2>
        <p className="text-body-scale text-ink-secondary">{dict.craft.intro}</p>
      </div>

      <MotionReveal>
        <div className="grid grid-cols-1 border-t border-hairline md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.id}
              className={`space-y-5 py-8 md:py-10 ${
                index > 0 ? "border-t border-hairline md:border-l md:border-t-0 md:pl-8" : ""
              } ${index < skillGroups.length - 1 ? "md:pr-8" : ""}`}
            >
              <h3 className="text-body-scale font-semibold text-ink">
                {group.title[locale]}
              </h3>
              <p className="text-body-scale text-ink-secondary">
                {group.summary[locale]}
              </p>
              <ul className="space-y-2 border-t border-hairline pt-4 text-meta-scale text-ink-muted">
                {group.items.map((item) => (
                  <li key={item} className="font-mono text-[13px] text-ink-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MotionReveal>
    </section>
  );
}
