"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitFork, Star } from "lucide-react";
import { ReadingProgressBar } from "@/components/case-study/ReadingProgressBar";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { GitHubRepoStats, ProjectCaseStudy } from "@/types/portfolio";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
  githubStats?: GitHubRepoStats;
}

export function CaseStudyView({
  project,
  nextProject,
  githubStats,
}: CaseStudyViewProps) {
  const { locale, dict } = useLocale();

  return (
    <>
      <ReadingProgressBar />
      <article className="mx-auto max-w-[1160px] px-6 pb-24 pt-10 sm:px-10 lg:pt-14">
      <Link
        href="/#work"
        className="interactive-link inline-flex items-center gap-2 text-meta-scale font-medium text-ink-secondary hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        <span>{dict.caseStudy.backToWork}</span>
      </Link>

      <header className="mt-8 space-y-6">
        <h1 className="text-hero max-w-[20ch] text-ink">{project.name}</h1>
        <p className="text-body-scale max-w-[62ch] text-ink-secondary">
          {project.tagline[locale]}
        </p>

        <dl className="grid grid-cols-1 gap-6 border-y border-hairline py-6 sm:grid-cols-3">
          <div>
            <dt className="text-meta-scale text-ink-muted">{dict.caseStudy.roleLabel}</dt>
            <dd className="mt-1 text-meta-scale font-medium text-ink">
              {project.role[locale]}
            </dd>
          </div>
          <div>
            <dt className="text-meta-scale text-ink-muted">{dict.caseStudy.yearLabel}</dt>
            <dd className="mt-1 font-mono text-meta-scale font-medium text-ink tabular-nums-strict">
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="text-meta-scale text-ink-muted">{dict.caseStudy.stackLabel}</dt>
            <dd className="mt-1 text-meta-scale font-medium text-ink">
              {project.stack.join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-6">
          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link inline-flex h-11 items-center gap-2 rounded-[6px] bg-accent px-5 text-meta-scale font-medium text-accent-ink hover:bg-accent-hover"
            >
              <span>{dict.caseStudy.visitLive}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}

          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={
                project.links.live
                  ? "interactive-link inline-flex items-center gap-1.5 text-meta-scale font-medium text-ink-secondary underline decoration-hairline-strong underline-offset-4 hover:text-ink hover:decoration-ink"
                  : "interactive-link inline-flex h-11 items-center gap-2 rounded-[6px] bg-accent px-5 text-meta-scale font-medium text-accent-ink hover:bg-accent-hover"
              }
            >
              <span>{dict.caseStudy.inspectRepo}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </header>

      {/* Full-width architectural project preview frame */}
      <figure className="mt-12 overflow-hidden rounded-[10px] border border-hairline bg-surface p-3 sm:p-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-canvas">
          <Image
            src={project.preview.image}
            alt={project.preview.alt[locale]}
            fill
            priority
            sizes="(min-width: 1160px) 1080px, 94vw"
            className="object-cover object-top"
          />
        </div>
      </figure>

      {/* Problem & Solution */}
      <div className="mt-16 grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-2">
        <section aria-labelledby="problem-heading" className="space-y-3">
          <h2 id="problem-heading" className="text-section-heading text-ink">
            {dict.caseStudy.problemHeading}
          </h2>
          <p className="text-body-scale max-w-[60ch] text-ink-secondary">
            {project.problem[locale]}
          </p>
        </section>

        <section aria-labelledby="solution-heading" className="space-y-3">
          <h2 id="solution-heading" className="text-section-heading text-ink">
            {dict.caseStudy.solutionHeading}
          </h2>
          <p className="text-body-scale max-w-[60ch] text-ink-secondary">
            {project.solution[locale]}
          </p>
        </section>
      </div>

      {/* Implementation Focus */}
      <section
        aria-labelledby="engineering-heading"
        className="mt-16 border-t border-hairline pt-12"
      >
        <h2 id="engineering-heading" className="text-section-heading text-ink">
          {dict.caseStudy.engineeringHeading}
        </h2>
        <ul className="mt-6 space-y-4">
          {project.engineeringFocus.map((point, idx) => (
            <li
              key={idx}
              className="text-body-scale flex max-w-[65ch] gap-3 text-ink-secondary"
            >
              <span
                className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{point[locale]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Architecture Decisions & Trade-offs */}
      <section
        aria-labelledby="decisions-heading"
        className="mt-16 border-t border-hairline pt-12"
      >
        <h2 id="decisions-heading" className="text-section-heading text-ink">
          {dict.caseStudy.decisionsHeading}
        </h2>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {project.architectureDecisions.map((decision, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
            >
              <h3 className="text-body-scale font-semibold text-ink lg:col-span-4">
                {decision.title[locale]}
              </h3>
              <div className="space-y-4 lg:col-span-8">
                <div>
                  <p className="text-meta-scale font-medium text-ink">
                    {dict.caseStudy.rationaleLabel}
                  </p>
                  <p className="mt-1 text-body-scale max-w-[62ch] text-ink-secondary">
                    {decision.rationale[locale]}
                  </p>
                </div>
                <div>
                  <p className="text-meta-scale font-medium text-ink">
                    {dict.caseStudy.tradeoffLabel}
                  </p>
                  <p className="mt-1 text-body-scale max-w-[62ch] text-ink-secondary">
                    {decision.tradeoff[locale]}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Proof */}
      <section
        aria-labelledby="proof-heading"
        className="mt-16 border-t border-hairline pt-12"
      >
        <h2 id="proof-heading" className="text-section-heading text-ink">
          {dict.caseStudy.verifiedProofHeading}
        </h2>

        <div
          className={`mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
            !githubStats && project.metrics.filter((m) => m.verified).length >= 3
              ? "lg:grid-cols-3"
              : ""
          }`}
        >
          {githubStats ? (
            <div className="rounded-[10px] border border-hairline bg-surface p-6">
              <div className="flex items-center gap-6 text-body-scale font-semibold text-ink tabular-nums-strict">
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {githubStats.stars} {dict.work.starsLabel}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <GitFork className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {githubStats.forks} {dict.work.forksLabel}
                  </span>
                </span>
              </div>
              <p className="mt-3 text-meta-scale text-ink-secondary">
                {project.metrics[0]?.context[locale]}
              </p>
            </div>
          ) : null}

          {project.metrics
            .filter((metric) => metric.verified)
            .map((metric, idx) => {
              if (githubStats && idx < 2) {
                return null;
              }
              return (
                <div
                  key={metric.label.en}
                  className="rounded-[10px] border border-hairline bg-surface p-6"
                >
                  <p className="text-meta-scale text-ink-muted">{metric.label[locale]}</p>
                  <p className="mt-1 text-section-heading font-semibold text-ink tabular-nums-strict">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-meta-scale text-ink-secondary">
                    {metric.context[locale]}
                  </p>
                </div>
              );
            })}
        </div>
      </section>

      {/* Next Project Navigation */}
      <nav
        aria-label={dict.caseStudy.nextProject}
        className="mt-20 border-t border-hairline pt-10"
      >
        <p className="text-meta-scale text-ink-muted">{dict.caseStudy.nextProject}</p>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="interactive-link mt-2 inline-flex items-center gap-3 text-section-heading text-ink hover:text-accent"
        >
          <span>{nextProject.name}</span>
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </nav>
      </article>
    </>
  );
}
