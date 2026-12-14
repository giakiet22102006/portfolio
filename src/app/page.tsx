import { ContactSection } from "@/components/sections/ContactSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { FeaturedCaseStudies } from "@/components/sections/FeaturedCaseStudies";
import { HeroStage } from "@/components/sections/HeroStage";
import { JourneySection } from "@/components/sections/JourneySection";
import { projects } from "@/data/projects";
import { resolvePortraitSrc } from "@/lib/assets";
import { fetchGitHubRepoStats } from "@/lib/github";
import type { GitHubRepoStats } from "@/types/portfolio";

export const revalidate = 86_400;

export default async function HomePage() {
  const { src: portraitSrc, isRealPhoto } = resolvePortraitSrc();

  const githubEntries = await Promise.all(
    projects
      .filter((project) => Boolean(project.githubRepo))
      .map(async (project) => {
        const repo = project.githubRepo!;
        const stats = await fetchGitHubRepoStats(repo);
        return [project.slug, stats] as const;
      })
  );

  const githubStatsBySlug: Record<string, GitHubRepoStats> =
    Object.fromEntries(githubEntries);

  return (
    <>
      <HeroStage portraitSrc={portraitSrc} isRealPortrait={isRealPhoto} />
      <FeaturedCaseStudies
        projects={projects}
        githubStatsBySlug={githubStatsBySlug}
      />
      <CraftSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
