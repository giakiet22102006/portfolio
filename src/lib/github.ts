import type { GitHubPublicRepo, GitHubRepoStats } from "@/types/portfolio";

interface FetchRepoStatsInput {
  owner: string;
  repo: string;
  fallbackStars: number;
  fallbackForks: number;
}

interface FetchMoreReposInput {
  owner: string;
  excludedRepos?: readonly string[];
  limit?: number;
}

const GITHUB_REVALIDATE_SECONDS = 86_400;
const GITHUB_TIMEOUT_MS = 5_000;
const DEFAULT_MORE_REPOS_LIMIT = 6;
const DEFAULT_EXCLUDED_REPOS = [
  "TravelVN",
  "tuyen-dung-IT",
  "ChemVerseVN",
  "antigravity-custom-theme-skill",
  "portfolio",
] as const;

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "giakiet-portfolio/1.0",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

/**
 * Fetches live repository star/fork counts with 24-hour ISR caching.
 * Always falls back to verified baseline figures on network failure or API rate limits
 * so static prerendering and production views never break or display 0.
 */
export async function fetchGitHubRepoStats(
  input: FetchRepoStatsInput
): Promise<GitHubRepoStats> {
  const fallback: GitHubRepoStats = {
    stars: input.fallbackStars,
    forks: input.fallbackForks,
    source: "fallback",
  };

  try {
    const response = await fetch(
      `https://api.github.com/repos/${input.owner}/${input.repo}`,
      {
        headers: buildGitHubHeaders(),
        signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
        next: { revalidate: GITHUB_REVALIDATE_SECONDS },
      }
    );

    if (!response.ok) {
      console.warn(
        `[github] Repo stats request returned HTTP ${response.status} for ${input.owner}/${input.repo}; using verified fallback.`
      );
      return fallback;
    }

    const payload: unknown = await response.json();
    if (!isGitHubRepoPayload(payload)) {
      console.warn(
        `[github] Unexpected payload shape for ${input.owner}/${input.repo}; using verified fallback.`
      );
      return fallback;
    }

    return {
      stars: Math.max(payload.stargazers_count, input.fallbackStars),
      forks: Math.max(payload.forks_count, input.fallbackForks),
      source: "live",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[github] Failed to fetch ${input.owner}/${input.repo} (${message}); using verified fallback.`
    );
    return fallback;
  }
}

/**
 * Fetches additional public GitHub repositories for progressive disclosure under
 * Featured Case Studies. Runs server-side with 24h ISR and degrades safely to [].
 */
export async function fetchMoreGitHubRepos(
  input: FetchMoreReposInput
): Promise<GitHubPublicRepo[]> {
  const limit = input.limit ?? DEFAULT_MORE_REPOS_LIMIT;

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(input.owner)}/repos?sort=updated&per_page=12`,
      {
        headers: buildGitHubHeaders(),
        signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
        next: { revalidate: GITHUB_REVALIDATE_SECONDS },
      }
    );

    if (!response.ok) {
      console.warn(
        `[github] Public repos request returned HTTP ${response.status} for ${input.owner}; falling back to [].`
      );
      return [];
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      console.warn(
        `[github] Unexpected repos list payload for ${input.owner}; falling back to [].`
      );
      return [];
    }

    return filterMoreGitHubRepos(payload, {
      owner: input.owner,
      excludedRepos: input.excludedRepos,
      limit,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[github] Failed to fetch repos list for ${input.owner} (${message}); falling back to [].`
    );
    return [];
  }
}

/**
 * Pure filtering pipeline: removes profile README repo, archived/disabled/private repos,
 * featured case studies, and undescribed forks (Option A), capping output at `limit`.
 */
export function filterMoreGitHubRepos(
  rawItems: readonly unknown[],
  options: {
    owner: string;
    excludedRepos?: readonly string[];
    limit?: number;
  }
): GitHubPublicRepo[] {
  // Always merge default exclusions (profile/featured/self-portfolio) with caller-provided names
  // so passing extra excludedRepos extends the filter instead of wiping defaults.
  const excludedSet = new Set<string>([
    options.owner.toLowerCase(),
    ...DEFAULT_EXCLUDED_REPOS.map((name) => name.toLowerCase()),
    ...(options.excludedRepos ?? []).map((name) => name.toLowerCase()),
  ]);
  const limit = Math.max(0, options.limit ?? DEFAULT_MORE_REPOS_LIMIT);
  const results: GitHubPublicRepo[] = [];

  for (const item of rawItems) {
    if (results.length >= limit) {
      break;
    }
    if (!isGitHubRepoListItem(item)) {
      continue;
    }
    if (item.archived || item.disabled || item.private) {
      continue;
    }

    const normalizedName = item.name.trim();
    if (!normalizedName || excludedSet.has(normalizedName.toLowerCase())) {
      continue;
    }

    if (!item.html_url.startsWith("https://github.com/")) {
      continue;
    }

    const cleanDescription =
      typeof item.description === "string" && item.description.trim().length > 0
        ? item.description.trim()
        : null;

    // Option A: retain forked repos only when they carry an explicit project description
    if (item.fork && !cleanDescription) {
      continue;
    }

    const cleanLanguage =
      typeof item.language === "string" && item.language.trim().length > 0
        ? item.language.trim()
        : null;

    results.push({
      name: normalizedName,
      htmlUrl: item.html_url,
      description: cleanDescription,
      language: cleanLanguage,
      stars: Math.max(0, item.stargazers_count),
      isFork: item.fork,
      updatedAt: item.updated_at,
    });
  }

  return results;
}

interface GitHubRepoPayload {
  stargazers_count: number;
  forks_count: number;
}

interface GitHubRepoListItem {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  disabled?: boolean;
  private?: boolean;
  updated_at: string;
}

function isGitHubRepoPayload(value: unknown): value is GitHubRepoPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.stargazers_count === "number" &&
    Number.isFinite(record.stargazers_count) &&
    typeof record.forks_count === "number" &&
    Number.isFinite(record.forks_count)
  );
}

function isGitHubRepoListItem(value: unknown): value is GitHubRepoListItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.name === "string" &&
    typeof record.html_url === "string" &&
    (record.description === null || typeof record.description === "string") &&
    (record.language === null || typeof record.language === "string") &&
    typeof record.stargazers_count === "number" &&
    Number.isFinite(record.stargazers_count) &&
    typeof record.fork === "boolean" &&
    typeof record.archived === "boolean" &&
    typeof record.updated_at === "string"
  );
}
