import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchGitHubRepoStats,
  fetchMoreGitHubRepos,
  filterMoreGitHubRepos,
} from "@/lib/github";

function makeRawRepo(overrides: Record<string, unknown> = {}) {
  return {
    name: "sample-repo",
    html_url: "https://github.com/giakiet22102006/sample-repo",
    description: "A sample engineering repository",
    language: "TypeScript",
    stargazers_count: 5,
    fork: false,
    archived: false,
    disabled: false,
    private: false,
    updated_at: "2026-12-13T16:00:00Z",
    ...overrides,
  };
}

describe("fetchGitHubRepoStats", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("returns live stars and forks when GitHub API succeeds", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ stargazers_count: 88, forks_count: 12 }),
    }) as unknown as typeof fetch;

    const result = await fetchGitHubRepoStats({
      owner: "giakiet22102006",
      repo: "antigravity-custom-theme-skill",
      fallbackStars: 74,
      fallbackForks: 9,
    });

    expect(result).toEqual({ stars: 88, forks: 12, source: "live" });
  });

  it("falls back to verified baseline stats on HTTP error without throwing", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
    }) as unknown as typeof fetch;

    const result = await fetchGitHubRepoStats({
      owner: "giakiet22102006",
      repo: "antigravity-custom-theme-skill",
      fallbackStars: 74,
      fallbackForks: 9,
    });

    expect(result).toEqual({ stars: 74, forks: 9, source: "fallback" });
  });

  it("falls back to verified baseline stats on network timeout", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    globalThis.fetch = vi
      .fn()
      .mockRejectedValue(new Error("The operation was aborted")) as unknown as typeof fetch;

    const result = await fetchGitHubRepoStats({
      owner: "giakiet22102006",
      repo: "antigravity-custom-theme-skill",
      fallbackStars: 74,
      fallbackForks: 9,
    });

    expect(result).toEqual({ stars: 74, forks: 9, source: "fallback" });
  });
});

describe("filterMoreGitHubRepos & fetchMoreGitHubRepos", () => {
  const originalFetch = globalThis.fetch;
  const originalToken = process.env.GITHUB_TOKEN;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalToken === undefined) {
      delete process.env.GITHUB_TOKEN;
    } else {
      process.env.GITHUB_TOKEN = originalToken;
    }
    vi.restoreAllMocks();
  });

  it("filters out profile repo, self portfolio repo, archived repos, 4 featured case studies, and undescribed forks while retaining described forks", () => {
    const raw = [
      makeRawRepo({ name: "giakiet22102006", html_url: "https://github.com/giakiet22102006/giakiet22102006" }),
      makeRawRepo({ name: "TravelVN", html_url: "https://github.com/giakiet22102006/TravelVN" }),
      makeRawRepo({ name: "tuyen-dung-it", html_url: "https://github.com/giakiet22102006/tuyen-dung-IT" }),
      makeRawRepo({ name: "ChemVerseVN", html_url: "https://github.com/giakiet22102006/ChemVerseVN" }),
      makeRawRepo({ name: "antigravity-custom-theme-skill", html_url: "https://github.com/giakiet22102006/antigravity-custom-theme-skill" }),
      makeRawRepo({ name: "portfolio", html_url: "https://github.com/giakiet22102006/portfolio" }),
      makeRawRepo({ name: "old-lab", archived: true, html_url: "https://github.com/giakiet22102006/old-lab" }),
      makeRawRepo({ name: "empty-fork", fork: true, description: "   ", html_url: "https://github.com/giakiet22102006/empty-fork" }),
      makeRawRepo({
        name: "bithawk-victim",
        fork: true,
        language: "Python",
        stargazers_count: 0,
        description: "HCMUTE Hackathon 2026 fork - BitHawk AI Security Shield",
        html_url: "https://github.com/giakiet22102006/bithawk-victim",
      }),
      makeRawRepo({
        name: "dev-toolkit",
        fork: false,
        language: "TypeScript",
        stargazers_count: 3,
        description: null,
        html_url: "https://github.com/giakiet22102006/dev-toolkit",
      }),
      makeRawRepo({
        name: "unsafe-url-repo",
        html_url: "javascript:alert(1)",
      }),
    ];

    const filtered = filterMoreGitHubRepos(raw, {
      owner: "giakiet22102006",
      limit: 6,
    });

    expect(filtered).toEqual([
      {
        name: "bithawk-victim",
        htmlUrl: "https://github.com/giakiet22102006/bithawk-victim",
        description: "HCMUTE Hackathon 2026 fork - BitHawk AI Security Shield",
        language: "Python",
        stars: 0,
        isFork: true,
        updatedAt: "2026-12-13T16:00:00Z",
      },
      {
        name: "dev-toolkit",
        htmlUrl: "https://github.com/giakiet22102006/dev-toolkit",
        description: null,
        language: "TypeScript",
        stars: 3,
        isFork: false,
        updatedAt: "2026-12-13T16:00:00Z",
      },
    ]);

    // Regression guard: passing explicit excludedRepos from HomePage must still exclude self "portfolio"
    const filteredWithCallerExclusions = filterMoreGitHubRepos(raw, {
      owner: "giakiet22102006",
      excludedRepos: ["TravelVN", "tuyen-dung-IT", "antigravity-custom-theme-skill", "dev-toolkit"],
      limit: 6,
    });
    expect(filteredWithCallerExclusions.map((repo) => repo.name)).toEqual([
      "bithawk-victim",
    ]);
  });

  it("caps filtered repositories at the requested limit", () => {
    const raw = Array.from({ length: 10 }, (_, idx) =>
      makeRawRepo({
        name: `tool-${idx + 1}`,
        html_url: `https://github.com/giakiet22102006/tool-${idx + 1}`,
      })
    );

    const filtered = filterMoreGitHubRepos(raw, {
      owner: "giakiet22102006",
      limit: 6,
    });

    expect(filtered).toHaveLength(6);
    expect(filtered.map((repo) => repo.name)).toEqual([
      "tool-1",
      "tool-2",
      "tool-3",
      "tool-4",
      "tool-5",
      "tool-6",
    ]);
  });

  it("sends Authorization header when GITHUB_TOKEN is set and parses filtered repos", async () => {
    process.env.GITHUB_TOKEN = "ghp_test_token";
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        makeRawRepo({ name: "TravelVN", html_url: "https://github.com/giakiet22102006/TravelVN" }),
        makeRawRepo({ name: "cli-helper", html_url: "https://github.com/giakiet22102006/cli-helper" }),
        makeRawRepo({ name: "ui-kit", html_url: "https://github.com/giakiet22102006/ui-kit" }),
      ],
    });
    globalThis.fetch = mockFetch as unknown as typeof fetch;

    const result = await fetchMoreGitHubRepos({ owner: "giakiet22102006" });

    expect(mockFetch).toHaveBeenCalledWith(
      "https://api.github.com/users/giakiet22102006/repos?sort=updated&per_page=12",
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer ghp_test_token",
        }),
        next: { revalidate: 86_400 },
      })
    );
    expect(result.map((repo) => repo.name)).toEqual(["cli-helper", "ui-kit"]);
  });

  it("returns empty array cleanly on HTTP 403 rate limit, timeout, or invalid payload", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
    }) as unknown as typeof fetch;
    expect(await fetchMoreGitHubRepos({ owner: "giakiet22102006" })).toEqual([]);

    globalThis.fetch = vi
      .fn()
      .mockRejectedValue(new Error("timeout")) as unknown as typeof fetch;
    expect(await fetchMoreGitHubRepos({ owner: "giakiet22102006" })).toEqual([]);

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: "unexpected object" }),
    }) as unknown as typeof fetch;
    expect(await fetchMoreGitHubRepos({ owner: "giakiet22102006" })).toEqual([]);
  });
});
