"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GitFork, Star } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { GitHubRepoStats, ProjectCaseStudy } from "@/types/portfolio";

interface FeaturedCaseStudiesProps {
  projects: ProjectCaseStudy[];
  githubStatsBySlug: Record<string, GitHubRepoStats>;
}

export function FeaturedCaseStudies({
  projects,
  githubStatsBySlug,
}: FeaturedCaseStudiesProps) {
  const { locale, dict } = useLocale();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1160px] px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="max-w-[60ch] space-y-3 pb-10">
        <h2 id="work-heading" className="text-section-heading text-ink">
          {dict.work.heading}
        </h2>
        <p className="text-body-scale text-ink-secondary">{dict.work.intro}</p>
      </div>

      <div>
        {projects.map((project, index) => {
          const liveStats = githubStatsBySlug[project.slug];

          return (
            <MotionReveal key={project.slug} delay={index * 0.04}>
              <article className="group grid grid-cols-1 gap-8 border-t border-hairline py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12 lg:py-16">
                {/* Wide editorial visual showcase frame */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="case-study-frame block self-start overflow-hidden rounded-[10px] border border-hairline bg-surface p-3 sm:p-4"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-canvas">
                    <Image
                      src={project.preview.image}
                      alt={project.preview.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 52vw, 92vw"
                      className="media-zoom object-cover object-top"
                    />
                  </div>
                </Link>

                {/* Narrative & proof column */}
                <div className="flex min-w-0 flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <p className="text-meta-scale text-ink-muted">
                      <span className="font-mono tabular-nums-strict">{project.year}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{project.category[locale]}</span>
                    </p>

                    <h3 className="text-section-heading text-ink">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="interactive-link hover:text-accent"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="text-body-scale max-w-[52ch] text-ink-secondary">
                      {project.tagline[locale]}
                    </p>

                    <p className="text-body-scale max-w-[52ch] text-ink-muted">
                      {project.summary[locale]}
                    </p>
                  </div>

                  <div className="space-y-5 border-t border-hairline pt-5">
                    {liveStats ? (
                      <div className="flex flex-wrap items-center gap-5 text-meta-scale font-medium text-ink">
                        <span className="inline-flex items-center gap-1.5 tabular-nums-strict">
                          <Star className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                          <span>
                            {liveStats.stars} {dict.work.starsLabel}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums-strict">
                          <GitFork className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                          <span>
                            {liveStats.forks} {dict.work.forksLabel}
                          </span>
                        </span>
                      </div>
                    ) : project.metrics.some((metric) => metric.verified) ? (
                      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 text-meta-scale text-ink">
                        {project.metrics
                          .filter((metric) => metric.verified)
                          .slice(0, 2)
                          .map((metric) => (
                            <span
                              key={metric.label.en}
                              className="inline-flex items-baseline gap-1.5"
                            >
                              <span className="font-mono font-semibold text-ink tabular-nums-strict">
                                {metric.value}
                              </span>
                              <span className="text-ink-muted">{metric.label[locale]}</span>
                            </span>
                          ))}
                      </div>
                    ) : null}

                    <p className="text-meta-scale text-ink-muted">
                      <span className="font-medium text-ink-secondary">
                        {dict.work.stackLabel}:{" "}
                      </span>
                      {project.stack.join(" · ")}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`${dict.work.readCaseStudy}: ${project.name}`}
                        className="group/cta interactive-link inline-flex items-center gap-1.5 text-meta-scale font-medium text-accent hover:text-accent-hover"
                      >
                        <span>{dict.work.readCaseStudy}</span>
                        <ArrowRight
                          className="arrow-slide h-4 w-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>

                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${dict.work.liveSite}: ${project.name}`}
                          className="group/ext interactive-link inline-flex items-center gap-1 text-meta-scale font-medium text-ink-secondary hover:text-ink"
                        >
                          <span>{dict.work.liveSite}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5 motion-reduce:transform-none"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}

                      {project.links.repo ? (
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${dict.work.sourceCode}: ${project.name}`}
                          className="group/ext interactive-link inline-flex items-center gap-1 text-meta-scale font-medium text-ink-secondary hover:text-ink"
                        >
                          <span>{dict.work.sourceCode}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5 motion-reduce:transform-none"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
