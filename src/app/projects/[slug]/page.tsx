import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study/CaseStudyView";
import { getProjectBySlug, projects } from "@/data/projects";
import { fetchGitHubRepoStats } from "@/lib/github";

export const revalidate = 86_400;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.tagline.vi,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Nguyễn Gia Kiệt`,
      description: project.tagline.vi,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length] ?? projects[0]!;

  const githubStats = project.githubRepo
    ? await fetchGitHubRepoStats(project.githubRepo)
    : undefined;

  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      githubStats={githubStats}
    />
  );
}
