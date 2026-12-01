import { expect, test, type Page } from "@playwright/test";
import { gotoTool } from "./helpers";

async function muteStats(page: Page): Promise<void> {
  await page.route("**/api/stats/events", (route) => route.fulfill({ status: 204 }));
}

async function assertNoHorizontalOverflow(page: Page, contextLabel: string): Promise<void> {
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    overflow.scrollWidth,
    `${contextLabel}: expected scrollWidth (${overflow.scrollWidth}) <= innerWidth (${overflow.innerWidth})`
  ).toBeLessThanOrEqual(overflow.innerWidth);
}

test.describe("Mobile viewport core flows", () => {
  test("home renders in zh-CN and en, theme and language switcher work with zero horizontal overflow", async ({
    page,
  }) => {
    await muteStats(page);

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.getByRole("link", { name: "工具箱" })).toBeVisible();
    await expect(page.getByRole("link", { name: /切换界面语言/ })).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile home (zh-CN light)");

    await page.getByRole("button", { name: "切换主题" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await assertNoHorizontalOverflow(page, "mobile home (zh-CN dark)");

    await page.getByRole("link", { name: /切换界面语言/ }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole("link", { name: "Toolbox" })).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile home (en)");
  });

  test("sidebar drawer opens, moves focus, marks main inert, closes on Escape, and navigates to /changelog", async ({
    page,
  }) => {
    await muteStats(page);
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: "打开导航菜单" });
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");

    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#sidebar-nav").getByRole("link").first()).toBeFocused();
    await expect(page.locator("main")).toHaveAttribute("inert", "");
    await expect(page.locator("main")).toHaveAttribute("aria-hidden", "true");
    await assertNoHorizontalOverflow(page, "mobile home with drawer open");

    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(menuButton).toBeFocused();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");

    await menuButton.click();
    const changelogLink = page
      .locator("#sidebar-nav")
      .getByRole("link", { name: /更新日志.*v0\.2\.0/ });
    await expect(changelogLink).toBeVisible();
    await changelogLink.click();

    await expect(page).toHaveURL(/\/changelog$/);
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("heading", { level: 1, name: "更新日志" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "v0.2.0" })).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile /changelog");
  });

  test("search and category pages render cleanly with zero horizontal overflow", async ({
    page,
  }) => {
    await muteStats(page);
    await page.goto("/");

    const searchInput = page.getByLabel("搜索工具");
    await searchInput.fill("Base64");
    await searchInput.press("Enter");

    await expect(page).toHaveURL(/\/search\?q=Base64/);
    await expect(page.locator('a.directory-card[href="/tools/base64"]').first()).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile /search?q=Base64");

    await page.goto("/category/dev");
    await expect(page.locator("h1")).toHaveText("文本与开发");
    await assertNoHorizontalOverflow(page, "mobile /category/dev");

    await page.goto("/en/search");
    await expect(page.locator("h1")).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile /en/search");
  });

  test("representative tools work on mobile with zero horizontal overflow", async ({ page }) => {
    await muteStats(page);

    await gotoTool(page, "base64");
    await page.locator("#base64-input").fill("hello world");
    await page.getByRole("button", { name: "编码为 Base64" }).click();
    await expect(page.locator(".result-box")).toContainText("aGVsbG8gd29ybGQ=");
    await assertNoHorizontalOverflow(page, "mobile /tools/base64");

    await gotoTool(page, "calculator");
    await page.locator("#expression").fill("(15 + 25) * 2");
    await expect(page.locator(".result-box")).toHaveText("80");
    await assertNoHorizontalOverflow(page, "mobile /tools/calculator");

    await gotoTool(page, "cable-ampacity");
    await page.getByRole("button", { name: "15 kW 三相水泵" }).click();
    await expect(
      page.getByRole("status").filter({ hasText: "施工估算满足载流要求" })
    ).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile /tools/cable-ampacity");

    await page.goto("/en/tools/base64");
    await expect(page.locator('[data-tool-ready="true"]')).toHaveCount(1);
    await expect(page.locator(".tool-language-note")).toBeVisible();
    await assertNoHorizontalOverflow(page, "mobile /en/tools/base64");
  });
});
