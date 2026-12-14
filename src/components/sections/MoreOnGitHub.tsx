"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { profile } from "@/data/profile";
import type { GitHubPublicRepo } from "@/types/portfolio";

interface MoreOnGitHubProps {
  repos: GitHubPublicRepo[];
}

export function MoreOnGitHub({ repos }: MoreOnGitHubProps) {
  const { dict } = useLocale();

  // Progressive disclosure: hide this secondary archive band if fewer than 2 repos remain
  if (repos.length < 2) {
    return null;
  }

  return (
    <section
      id="more-github"
      aria-labelledby="more-github-heading"
      className="mx-auto max-w-[1160px] px-6 pb-16 pt-4 sm:px-10 lg:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
        <div className="max-w-[58ch] space-y-2">
          <h2 id="more-github-heading" className="text-section-heading text-ink">
            {dict.moreGithub.heading}
          </h2>
          <p className="text-body-scale text-ink-secondary">
            {dict.moreGithub.intro}
          </p>
        </div>

        <a
          href={`${profile.links.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-link inline-flex items-center gap-1.5 text-meta-scale font-medium text-accent hover:text-accent-hover"
        >
          <span>{dict.moreGithub.viewAll}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>

      <MotionReveal>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${dict.moreGithub.openRepoLabel}: ${repo.name}`}
                className="group case-study-frame flex h-full flex-col justify-between gap-4 rounded-2xl border border-hairline bg-elevated p-5 sm:p-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h3 className="interactive-link min-w-0 break-words font-display text-body-scale font-bold text-ink group-hover:text-accent">
                        {repo.name}
                      </h3>
                      {repo.isFork ? (
                        <span className="shrink-0 rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-[12px] font-medium leading-tight text-ink-muted">
                          {dict.moreGithub.forkBadge}
                        </span>
                      ) : null}
                    </div>

                    <ArrowUpRight
                      className="interactive-link mt-1 h-4 w-4 shrink-0 text-ink-muted group-hover:text-accent"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="line-clamp-2 text-meta-scale text-ink-secondary">
                    {repo.description ?? dict.moreGithub.noDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[13px] text-ink-muted">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface px-2.5 py-0.5 font-medium text-ink-secondary">
                      <span
                        className="h-2 w-2 rounded-full bg-accent/70"
                        aria-hidden="true"
                      />
                      <span>{repo.language}</span>
                    </span>
                  ) : null}

                  <span className="inline-flex items-center gap-1.5 tabular-nums-strict">
                    <Star
                      className="h-3.5 w-3.5 text-ink-muted"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>
                      {repo.stars} {dict.moreGithub.starsLabel}
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </MotionReveal>
    </section>
  );
}
