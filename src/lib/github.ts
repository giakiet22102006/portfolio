import type { GitHubRepoStats } from "@/types/portfolio";

interface FetchRepoStatsInput {
  owner: string;
  repo: string;
  fallbackStars: number;
  fallbackForks: number;
}

const GITHUB_REVALIDATE_SECONDS = 86_400;
const GITHUB_TIMEOUT_MS = 5_000;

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

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "giakiet-portfolio/1.0",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/${input.owner}/${input.repo}`,
      {
        headers,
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

interface GitHubRepoPayload {
  stargazers_count: number;
  forks_count: number;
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
