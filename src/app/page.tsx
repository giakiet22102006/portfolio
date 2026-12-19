import { ContactSection } from "@/components/sections/ContactSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { FeaturedCaseStudies } from "@/components/sections/FeaturedCaseStudies";
import { HeroStage } from "@/components/sections/HeroStage";
import { JourneySection } from "@/components/sections/JourneySection";
import { MoreOnGitHub } from "@/components/sections/MoreOnGitHub";
import { PortfolioMarqueeBand } from "@/components/sections/PortfolioMarqueeBand";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { resolvePortraitSrc } from "@/lib/assets";
import { fetchGitHubRepoStats, fetchMoreGitHubRepos } from "@/lib/github";
import type { GitHubRepoStats } from "@/types/portfolio";

export const revalidate = 86_400;

function extractFeaturedRepoNames(): string[] {
  const names = new Set<string>();
  for (const project of projects) {
    if (project.githubRepo?.repo) {
      names.add(project.githubRepo.repo);
    }
    if (project.links.repo) {
      const segment = project.links.repo.replace(/\/+$/, "").split("/").pop();
      if (segment) {
        names.add(segment);
      }
    }
  }
  return Array.from(names);
}

export default async function HomePage() {
  const { src: portraitSrc, isRealPhoto } = resolvePortraitSrc();
  const githubOwner = profile.handle.replace(/^@/, "");

  // Fetch featured repo stats and public repo list concurrently to avoid server waterfalls
  const [githubEntries, moreGitHubRepos] = await Promise.all([
    Promise.all(
      projects
        .filter((project) => Boolean(project.githubRepo))
        .map(async (project) => {
          const repo = project.githubRepo!;
          const stats = await fetchGitHubRepoStats(repo);
          return [project.slug, stats] as const;
        })
    ),
    fetchMoreGitHubRepos({
      owner: githubOwner,
      excludedRepos: extractFeaturedRepoNames(),
      limit: 6,
    }),
  ]);

  const githubStatsBySlug: Record<string, GitHubRepoStats> =
    Object.fromEntries(githubEntries);

  return (
    <>
      <HeroStage portraitSrc={portraitSrc} isRealPortrait={isRealPhoto} />
      <PortfolioMarqueeBand />
      <FeaturedCaseStudies
        projects={projects}
        githubStatsBySlug={githubStatsBySlug}
      />
      <MoreOnGitHub repos={moreGitHubRepos} />
      <CraftSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
