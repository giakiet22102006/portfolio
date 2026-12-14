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
  });
});
