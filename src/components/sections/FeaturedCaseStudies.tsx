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
  const [flagship, ...restProjects] = projects;
  // Balanced 1-2-1 Bento when we have 4 projects (or any odd count of secondary items >= 3):
  // Top Flagship Horizontal + Even 2-Column Middle Grid + Closing Horizontal Card.
  const hasClosingFeatured = restProjects.length >= 3 && restProjects.length % 2 === 1;
  const middleProjects = hasClosingFeatured
    ? restProjects.slice(0, -1)
    : restProjects;
  const closingFeatured = hasClosingFeatured
    ? restProjects[restProjects.length - 1]
    : undefined;

  const renderMetrics = (project: ProjectCaseStudy) => {
    const liveStats = githubStatsBySlug[project.slug];

    if (liveStats) {
      return (
        <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-ink">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/80 px-3 py-1 tabular-nums-strict">
            <Star className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {liveStats.stars} {dict.work.starsLabel}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/80 px-3 py-1 tabular-nums-strict">
            <GitFork className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {liveStats.forks} {dict.work.forksLabel}
            </span>
          </span>
        </div>
      );
    }

    const verifiedMetrics = project.metrics.filter((metric) => metric.verified).slice(0, 2);
    if (verifiedMetrics.length === 0) {
      return null;
    }

    return (
      <div className="flex flex-wrap items-stretch gap-2 sm:items-center sm:gap-2.5">
        {verifiedMetrics.map((metric) => (
          <span
            key={metric.label.en}
            className="inline-flex max-w-full flex-col items-start gap-0.5 rounded-xl border border-hairline bg-surface/80 px-3 py-1.5 text-[13px] leading-snug sm:flex-row sm:items-baseline sm:gap-1.5 sm:rounded-full sm:py-1"
          >
            <span className="font-semibold text-ink tabular-nums-strict">
              {metric.value}
            </span>
            <span className="text-[12.5px] text-ink-muted sm:text-[13px]">
              {metric.label[locale]}
            </span>
          </span>
        ))}
      </div>
    );
  };

  const renderActionRow = (project: ProjectCaseStudy) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${dict.work.readCaseStudy}: ${project.name}`}
        className="group/cta interactive-link inline-flex items-center gap-1.5 text-meta-scale font-semibold text-accent hover:text-accent-hover"
      >
        <span>{dict.work.readCaseStudy}</span>
        <ArrowRight className="arrow-slide h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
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
  );

  const renderHorizontalCard = (
    project: ProjectCaseStudy,
    options: { reversed?: boolean; delay?: number } = {}
  ) => {
    const { reversed = false, delay = 0 } = options;
    return (
      <MotionReveal delay={delay}>
        <article className="group case-study-frame overflow-hidden rounded-2xl border border-hairline bg-elevated p-5 sm:p-6 lg:p-7">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`${dict.work.readCaseStudy}: ${project.name}`}
              className={`block overflow-hidden rounded-xl border border-hairline bg-surface p-2 lg:col-span-7 ${
                reversed ? "lg:order-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-canvas">
                <Image
                  src={project.preview.image}
                  alt={project.preview.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 54vw, 92vw"
                  className="media-zoom object-cover object-top"
                />
              </div>
            </Link>

            <div
              className={`flex min-w-0 flex-col justify-between gap-6 lg:col-span-5 ${
                reversed ? "lg:order-1" : ""
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
                  <span className="rounded-full bg-surface px-2.5 py-0.5 font-medium text-ink-secondary tabular-nums-strict">
                    {project.year}
                  </span>
                  <span>{project.category[locale]}</span>
                </div>

                <h3 className="text-section-heading text-ink">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="interactive-link hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </h3>

                <p className="text-body-scale text-ink-secondary">
                  {project.tagline[locale]}
                </p>

                <p className="text-meta-scale text-ink-muted">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="space-y-4">
                {renderMetrics(project)}

                <ul
                  aria-label={dict.work.stackLabel}
                  className="flex flex-wrap gap-1.5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-hairline bg-canvas/80 px-2.5 py-1 text-[12px] font-medium text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {renderActionRow(project)}
              </div>
            </div>
          </div>
        </article>
      </MotionReveal>
    );
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1160px] px-6 py-16 sm:px-10 lg:py-24"
    >
      <div className="max-w-[60ch] space-y-3 pb-10">
        <h2 id="work-heading" className="text-section-heading text-ink">
          {dict.work.heading}
        </h2>
        <p className="text-body-scale text-ink-secondary">{dict.work.intro}</p>
      </div>

      {/* Asymmetric Soft Bento Showcase: 1-2-1 Balanced Grid (Zero Orphan Cards) */}
      <div className="space-y-6">
        {flagship ? renderHorizontalCard(flagship) : null}

        {middleProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {middleProjects.map((project, idx) => (
              <MotionReveal key={project.slug} delay={(idx + 1) * 0.05} className="h-full">
                <article className="group case-study-frame flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-hairline bg-elevated p-5 sm:p-6">
                  <div className="space-y-5">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`${dict.work.readCaseStudy}: ${project.name}`}
                      className="block overflow-hidden rounded-xl border border-hairline bg-surface p-2"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-canvas">
                        <Image
                          src={project.preview.image}
                          alt={project.preview.alt[locale]}
                          fill
                          sizes="(min-width: 1024px) 44vw, 92vw"
                          className="media-zoom object-cover object-top"
                        />
                      </div>
                    </Link>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[13px] text-ink-muted">
                        <span className="rounded-full bg-surface px-2.5 py-0.5 font-medium text-ink-secondary tabular-nums-strict">
                          {project.year}
                        </span>
                        <span>{project.category[locale]}</span>
                      </div>

                      <h3 className="text-section-heading text-ink">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="interactive-link hover:text-accent"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="text-body-scale text-ink-secondary">
                        {project.tagline[locale]}
                      </p>

                      <p className="text-meta-scale text-ink-muted">
                        {project.summary[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-hairline/70 pt-5">
                    {renderMetrics(project)}

                    <ul
                      aria-label={dict.work.stackLabel}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-hairline bg-canvas/80 px-2.5 py-1 text-[12px] font-medium text-ink-secondary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {renderActionRow(project)}
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        ) : null}

        {closingFeatured
          ? renderHorizontalCard(closingFeatured, { reversed: true, delay: 0.12 })
          : null}
      </div>
    </section>
  );
}
