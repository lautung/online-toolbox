import { expect, test, type BrowserContext, type Page } from "@playwright/test";

// 双语站的访客状态边界（docs/adr/0007）：工作区仍是中文、首页语言提示，
// 以及收藏/最近使用跨语言共享。提示是客户端行为，页面级断言放在 HTTP
// 级 E2E（与 smoke.spec 同一运行方式）。
const PREFERENCE_KEY = "toolbox:locale-preference";

// 热门工具统计（docs/adr/0002）会写进与其他 E2E 共用的本地 D1；本 spec 反复
// 打开工具页只为验证界面与访客状态，若照常上报会污染 smoke.spec 依赖的
// 「base64 排第一」断言。因此统一拦下统计上报。
const STATS_EVENTS = "**/api/stats/events";
async function muteStats(target: Page | BrowserContext): Promise<void> {
  await target.route(STATS_EVENTS, (route) => route.abort());
}

test.describe("Chinese-only workspace notice", () => {
  test("English tool pages carry it and Chinese tool pages do not", async ({ page }) => {
    await muteStats(page);
    await page.goto("/en/tools/json");
    const notice = page.locator(".tool-language-note");
    await expect(notice).toBeVisible();
    await expect(notice).toContainText("currently available in Chinese only");

    await page.goto("/tools/json");
    await expect(page.locator(".tool-language-note")).toHaveCount(0);
  });

  test("is visible with JavaScript disabled because it is server-rendered", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await context.newPage();

      await page.goto("/en/tools/json");
      await expect(page.locator(".tool-language-note")).toContainText(
        "currently available in Chinese only"
      );

      await page.goto("/tools/json");
      await expect(page.locator(".tool-language-note")).toHaveCount(0);
    } finally {
      await context.close();
    }
  });
});

test.describe("home locale hint", () => {
  test("appears only when a recorded preference differs from the current language", async ({
    browser,
  }) => {
    const seed = (value: string) =>
      `localStorage.setItem(${JSON.stringify(PREFERENCE_KEY)}, ${JSON.stringify(value)})`;

    // 未记录偏好：不打扰。
    const unrecorded = await browser.newContext();
    try {
      const page = await unrecorded.newPage();
      await page.goto("/");
      await expect(page.locator(".locale-hint")).toHaveCount(0);
    } finally {
      await unrecorded.close();
    }

    // 偏好与当前语言一致：不显示。
    const equal = await browser.newContext();
    try {
      await equal.addInitScript(seed("zh-CN"));
      const page = await equal.newPage();
      await page.goto("/");
      await expect(page.locator(".locale-hint")).toHaveCount(0);
    } finally {
      await equal.close();
    }

    // 偏好为英文、当前是中文首页：显示，并指向英文首页。
    const differs = await browser.newContext();
    try {
      await differs.addInitScript(seed("en"));
      const page = await differs.newPage();
      await page.goto("/");
      const hint = page.locator(".locale-hint");
      await expect(hint).toBeVisible();
      await expect(hint.locator("a.locale-hint-action")).toHaveAttribute("href", "/en");
    } finally {
      await differs.close();
    }

    // 反向：英文首页上偏好是中文。
    const reverse = await browser.newContext();
    try {
      await reverse.addInitScript(seed("zh-CN"));
      const page = await reverse.newPage();
      await page.goto("/en");
      const hint = page.locator(".locale-hint");
      await expect(hint).toBeVisible();
      await expect(hint.locator("a.locale-hint-action")).toHaveAttribute("href", "/");
    } finally {
      await reverse.close();
    }
  });

  test("is dismissible and never auto-redirects", async ({ browser }) => {
    const context = await browser.newContext();
    try {
      await context.addInitScript(() => localStorage.setItem("toolbox:locale-preference", "en"));
      const page = await context.newPage();
      const navigations: string[] = [];
      page.on("framenavigated", (frame) => {
        if (frame === page.mainFrame()) navigations.push(frame.url());
      });

      await page.goto("/");
      const hint = page.locator(".locale-hint");
      await expect(hint).toBeVisible();

      // 给「自动跳转」足够的发生窗口：URL 与导航次数都必须保持不变。
      const navigationsAfterLoad = navigations.length;
      await page.waitForTimeout(1000);
      await expect(page).toHaveURL(/\/$/);
      expect(navigations.length).toBe(navigationsAfterLoad);

      await page.getByRole("button", { name: "关闭" }).click();
      await expect(hint).toHaveCount(0);
      await expect(page).toHaveURL(/\/$/);

      // 「关闭后不再打扰本次浏览」（spec #93 用户故事 24）：离开首页再回来，
      // 提示条不应重新出现。这是会话级存储的职责，组件 state 做不到。
      await page.goto("/tools/bmi");
      await page.goto("/");
      await expect(hint).toHaveCount(0);
    } finally {
      await context.close();
    }
  });

  test("is confined to the home page", async ({ browser }) => {
    const context = await browser.newContext();
    try {
      await context.addInitScript(() => localStorage.setItem("toolbox:locale-preference", "en"));
      await muteStats(context);
      const page = await context.newPage();

      for (const path of ["/category/pdf", "/search", "/tools/json"]) {
        await page.goto(path);
        await expect(page.locator(".locale-hint")).toHaveCount(0);
      }
    } finally {
      await context.close();
    }
  });
});

test.describe("visitor state across languages", () => {
  test("favorites and recent tools survive switching language", async ({ page }) => {
    await muteStats(page);
    await page.goto("/tools/json");
    await page.locator('[data-tool-ready="true"]').waitFor();
    await page.getByRole("button", { name: "收藏 JSON 工具" }).click();

    await page.goto("/en/tools/json");
    await page.locator('[data-tool-ready="true"]').waitFor();
    // The catalog copy is bilingual, so the English page names the tool in
    // English. Assert on the stable part of the label rather than the Chinese
    // title, which would couple this test to the translation table.
    await expect(page.locator('button[aria-pressed][aria-label*="favorites"]')).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await page.goto("/en?view=favorites");
    await expect(
      page.locator(".tool-list").locator('a.tool-row-main[href="/en/tools/json"]')
    ).toHaveCount(1);

    await page.goto("/en?view=recent");
    await expect(
      page.locator(".tool-list").locator('a.tool-row-main[href="/en/tools/json"]')
    ).toHaveCount(1);
  });
});

test.describe("language switcher", () => {
  test("keeps the search query when switching language", async ({ page }) => {
    // 规格 #93 用户故事 18：英文站搜索后，URL 里的查询串要能保留与回显。
    await page.goto("/en/search?q=base64");
    await expect(page.locator(".directory-card").first()).toBeVisible();

    await page.locator(".language-switch").click();
    await page.waitForURL("**/search?q=base64");

    // 语言确实换了，查询串与结果集随之保留。
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.locator(".directory-card").first()).toBeVisible();
    await expect(
      page.locator(".directory-card").filter({ hasText: "Base64" }).first()
    ).toBeVisible();
  });

  test("falls back to the target home from a page only one language has", async ({ page }) => {
    // /changelog 只有中文（docs/adr/0007）：切到英文时应落在英文首页。
    await page.goto("/changelog");
    await page.locator(".language-switch").click();
    await page.waitForURL("**/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});
