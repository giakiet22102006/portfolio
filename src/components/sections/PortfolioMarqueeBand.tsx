"use client";

import { useState } from "react";
import { TechLogo } from "@/components/icons/TechLogo";
import {
  KineticMarquee,
  MarqueePauseButton,
} from "@/components/motion/KineticMarquee";
import { useLocale } from "@/components/providers/LocaleProvider";

const CORE_TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Docker",
  "Vitest",
  "Playwright",
  "GitHub Actions",
] as const;

const PROOF_DOT_TONES = [
  "bg-accent-emerald",
  "bg-accent-sky",
  "bg-accent",
] as const;

export function PortfolioMarqueeBand() {
  const { dict } = useLocale();
  const [paused, setPaused] = useState(false);

  const techItems = CORE_TECH_STACK.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-2xs"
    >
      <TechLogo name={tech} />
      <span>{tech}</span>
    </span>
  ));

  const proofItems = dict.marquee.proofItems.map((proof, index) => (
    <span
      key={proof}
      className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas/90 px-3.5 py-1.5 text-[13px] font-medium text-ink-secondary tabular-nums-strict"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          PROOF_DOT_TONES[index % PROOF_DOT_TONES.length]
        }`}
      />
      <span>{proof}</span>
    </span>
  ));

  return (
    <section
      aria-label={dict.marquee.sectionLabel}
      className="overflow-x-clip border-y border-hairline bg-surface/55 py-5"
    >
      <div className="mx-auto max-w-[1160px] space-y-2.5 px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <p className="text-[13px] font-medium text-ink-muted">
            {dict.marquee.sectionLabel}
          </p>
          <MarqueePauseButton
            paused={paused}
            onToggle={() => setPaused((prev) => !prev)}
            pauseLabel={dict.marquee.pauseLabel}
            resumeLabel={dict.marquee.resumeLabel}
          />
        </div>

        <KineticMarquee
          label={dict.marquee.skillsLabel}
          items={techItems}
          reverse={false}
          durationSeconds={38}
          paused={paused}
        />

        <KineticMarquee
          label={dict.marquee.proofLabel}
          items={proofItems}
          reverse={true}
          durationSeconds={46}
          paused={paused}
        />
      </div>
    </section>
  );
}
