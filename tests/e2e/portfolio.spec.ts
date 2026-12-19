import { expect, test } from "@playwright/test";

test.describe("Portfolio E2E verification", () => {
  test("renders Home cleanly in Light Editorial default with zero console errors or horizontal overflow", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });

    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toContainText("Xây dựng ứng dụng web sắc nét");

    const theme = await page.evaluate(
      () => document.documentElement.dataset.theme
    );
    expect(theme).toBe("light");

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Ensure every visible header button/link stays strictly inside the viewport (no right-edge clip on 390px mobile)
    const headerControlsClipped = await page.evaluate(() => {
      const header = document.querySelector("header");
      if (!header) return true;
      const maxRight = document.documentElement.clientWidth + 0.5;
      const controls = Array.from(header.querySelectorAll("a, button"));
      return controls.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.right > maxRight;
      });
    });
    expect(headerControlsClipped).toBe(false);

    expect(consoleErrors).toEqual([]);
  });

  test("switches VI/EN language and Light/Dark Engineering theme seamlessly", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(
      page.getByRole("heading", { level: 1 })
    ).toContainText("Building crisp web software");

    const themeButton = page.getByRole("button", {
      name: /Switch to dark engineering mode/i,
    });
    await themeButton.click();

    const themeState = await page.evaluate(() => ({
      dataTheme: document.documentElement.dataset.theme,
      metaColorScheme: document
        .querySelector('meta[name="color-scheme"]')
        ?.getAttribute("content"),
    }));
    expect(themeState.dataTheme).toBe("dark");
    expect(themeState.metaColorScheme).toBe("dark");
  });

  test("navigates into Case Study detail pages and responds healthy on /api/health", async ({
    page,
    request,
  }) => {
    const health = await request.get("/api/health");
    expect(health.status()).toBe(200);
    const body = await health.json();
    expect(body.status).toBe("ok");

    await page.goto("/");
    await page.getByRole("link", { name: "TravelVN (VN.TRAVEL)" }).first().click();
    await expect(page).toHaveURL(/\/projects\/travelvn$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("TravelVN (VN.TRAVEL)");

    const overflowOnCaseStudy = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflowOnCaseStudy).toBe(false);

    const progressBar = page.getByRole("progressbar");
    await expect(progressBar).toBeVisible();

    await page.goto("/projects/chemverse-vn");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("ChemVerse VN");
  });

  test("operates Bento mini-widgets and Ctrl+K Command Palette cleanly", async ({
    page,
  }) => {
    await page.goto("/");

    // 1. Toggle VN.ITJobs Query Benchmark widget between Compound IXSCAN and COLLSCAN
    const collscanButton = page.getByRole("button", { name: "COLLSCAN", exact: true });
    await collscanButton.click();
    await expect(collscanButton).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("10,000 / 10,000")).toBeVisible();

    const ixscanButton = page.getByRole("button", {
      name: "Compound IXSCAN",
      exact: true,
    });
    await ixscanButton.click();
    await expect(ixscanButton).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("24 / 10,000")).toBeVisible();

    // 2. Switch Antigravity Theme Swatch Preview locally without altering global light theme
    const midnightButton = page.getByRole("button", {
      name: "Midnight Obsidian",
      exact: true,
    });
    await midnightButton.click();
    await expect(midnightButton).toHaveAttribute("aria-pressed", "true");
    expect(
      await page.evaluate(() => document.documentElement.dataset.theme)
    ).toBe("light");

    // 3. Open Command Palette via Ctrl+K, search, and close via Escape
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByRole("combobox");
    await searchInput.fill("VN.ITJobs");
    await expect(
      dialog.getByRole("option", { name: /VN\.ITJobs/i })
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("renders Dual-Row Kinetic Marquee tracks in VI and EN without pause button", async ({
    page,
  }) => {
    await page.goto("/");

    const marquees = page.locator(".pf-marquee");
    await expect(marquees).toHaveCount(2);
    await expect(
      page.getByRole("region", { name: "Dải công nghệ cốt lõi đang sử dụng" })
    ).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Dải chỉ số kỹ thuật đã kiểm chứng" })
    ).toBeVisible();

    const directions = await marquees.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("data-reverse"))
    );
    expect(directions).toEqual(["false", "true"]);

    await expect(
      page.getByRole("button", { name: "Tạm dừng", exact: true })
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Chạy tiếp", exact: true })
    ).toHaveCount(0);

    // Switch to EN and verify English marquee landmarks and absence of Pause/Resume button
    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(marquees).toHaveCount(2);
    await expect(
      page.getByRole("region", { name: "Core technologies used in production" })
    ).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Verified engineering proof metrics" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Pause", exact: true })
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Resume", exact: true })
    ).toHaveCount(0);
  });

  test("respects prefers-reduced-motion: reduce for marquee and hero accent rotation", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    // Marquee tracks run no CSS animation under reduced motion
    const tracks = page.locator(".pf-marquee-track");
    await expect(tracks).toHaveCount(2);
    const animationNames = await tracks.evaluateAll((nodes) =>
      nodes.map((track) => getComputedStyle(track).animationName)
    );
    expect(animationNames.every((name) => name === "none")).toBe(true);

    // Hero stays pinned to initial accent phrase [0]
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Xây dựng ứng dụng web sắc nét"
    );

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("locks Hero CTA vertical position when rotating headline accents change line count", async ({
    page,
  }) => {
    await page.goto("/");

    const heading = page.getByRole("heading", { level: 1 });
    const primaryCta = page.locator('section#top a[href="#work"]');

    await expect(heading).toContainText("sắc nét");
    const boxBefore = await primaryCta.boundingBox();
    expect(boxBefore).not.toBeNull();

    // Wait for the 3.6s accent rotation to advance from 3-line to 4-line phrase
    await expect(heading).toContainText("chuẩn kiểm thử", { timeout: 6500 });
    await expect(heading).not.toContainText("sắc nét");

    const boxAfter = await primaryCta.boundingBox();
    expect(boxAfter).not.toBeNull();
    expect(Math.abs(boxAfter!.y - boxBefore!.y)).toBeLessThanOrEqual(1);
  });
});
