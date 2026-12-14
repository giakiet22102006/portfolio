import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchGitHubRepoStats } from "@/lib/github";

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
