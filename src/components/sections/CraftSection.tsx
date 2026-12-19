"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { QueryBenchmarkWidget } from "@/components/sections/widgets/QueryBenchmarkWidget";
import { ThemeSwatchWidget } from "@/components/sections/widgets/ThemeSwatchWidget";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillGroups } from "@/data/profile";

export function CraftSection() {
  const { locale, dict } = useLocale();
  const [frontendGroup, fullstackGroup, deliveryGroup] = skillGroups;

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="relative overflow-x-clip bg-surface/40 py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="max-w-[60ch] space-y-3 pb-10">
          <h2 id="craft-heading" className="text-section-heading text-ink">
            {dict.craft.heading}
          </h2>
          <p className="text-body-scale text-ink-secondary">{dict.craft.intro}</p>
        </div>

        {/* Asymmetric 12-column Bento Grid (7/5 + 5/7) */}
        <MotionReveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Tile 1 (7 cols): Frontend Architecture & Craft */}
            {frontendGroup ? (
              <SpotlightCard className="lg:col-span-7">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h3 className="text-section-heading text-ink">
                      {frontendGroup.title[locale]}
                    </h3>
                    <p className="text-body-scale max-w-[54ch] text-ink-secondary">
                      {frontendGroup.summary[locale]}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-t border-hairline pt-5 sm:grid-cols-3">
                    <div className="space-y-1">
                      <dt className="flex items-center gap-2 text-meta-scale font-medium text-ink">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-sky"
                        />
                        <span>{dict.craft.frontendPrinciples.performanceLabel}</span>
                      </dt>
                      <dd className="text-meta-scale text-ink-muted">
                        {dict.craft.frontendPrinciples.performanceDetail}
                      </dd>
                    </div>
                    <div className="space-y-1">
                      <dt className="flex items-center gap-2 text-meta-scale font-medium text-ink">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald"
                        />
                        <span>{dict.craft.frontendPrinciples.accessibilityLabel}</span>
                      </dt>
                      <dd className="text-meta-scale text-ink-muted">
                        {dict.craft.frontendPrinciples.accessibilityDetail}
                      </dd>
                    </div>
                    <div className="space-y-1">
                      <dt className="flex items-center gap-2 text-meta-scale font-medium text-ink">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{dict.craft.frontendPrinciples.motionLabel}</span>
                      </dt>
                      <dd className="text-meta-scale text-ink-muted">
                        {dict.craft.frontendPrinciples.motionDetail}
                      </dd>
                    </div>
                  </dl>

                  <ul className="flex flex-wrap gap-2 border-t border-hairline pt-5">
                    {frontendGroup.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-hairline bg-canvas/80 px-3 py-1 text-[13px] font-medium text-ink-secondary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ) : null}

            {/* Tile 2 (5 cols): Interactive MongoDB Query Benchmark */}
            <SpotlightCard className="lg:col-span-5">
              <QueryBenchmarkWidget />
            </SpotlightCard>

            {/* Tile 3 (5 cols): Interactive Antigravity Theme Swatch Preview */}
            <SpotlightCard className="lg:col-span-5">
              <ThemeSwatchWidget />
            </SpotlightCard>

            {/* Tile 4 (7 cols): Full-Stack Data Layer + Testing & Delivery */}
            <SpotlightCard className="lg:col-span-7">
              {/* CSS subgrid locks the horizontal baseline of both tag groups across columns */}
              <div className="grid h-full grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:grid-rows-[auto_1fr] sm:divide-x sm:divide-y-0">
                {[fullstackGroup, deliveryGroup].map((group, idx) =>
                  group ? (
                    <div
                      key={group.id}
                      className={`grid grid-rows-[auto_1fr] gap-5 sm:row-span-2 sm:grid-rows-subgrid ${
                        idx === 0 ? "pb-6 sm:pb-0 sm:pr-6" : "pt-6 sm:pl-6 sm:pt-0"
                      }`}
                    >
                      <div className="space-y-2.5 self-start">
                        <h3 className="text-body-scale font-semibold text-ink">
                          {group.title[locale]}
                        </h3>
                        <p className="text-meta-scale text-ink-secondary">
                          {group.summary[locale]}
                        </p>
                      </div>

                      <ul className="flex flex-wrap content-start gap-2 border-t border-hairline pt-4">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-hairline bg-canvas/80 px-2.5 py-1 text-[13px] font-medium text-ink-secondary"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null
                )}
              </div>
            </SpotlightCard>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
