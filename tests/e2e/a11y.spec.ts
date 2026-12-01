import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

interface RecordedCspViolation {
  violatedDirective: string;
  effectiveDirective: string;
  blockedURI: string;
  sourceFile: string;
}

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const BLOCKING_IMPACTS = new Set(["serious", "critical"]);

async function attachRuntimeGuard(page: Page) {
  const pageErrors: string[] = [];
  const runtimeViolations: RecordedCspViolation[] = [];

  await page.addInitScript(() => {
    const key = "__cspViolations";
    const win = window as unknown as Record<string, unknown>;
    if (!Array.isArray(win[key])) {
      win[key] = [];
    }
    document.addEventListener("securitypolicyviolation", (event) => {
      (win[key] as RecordedCspViolation[]).push({
        violatedDirective: event.violatedDirective,
        effectiveDirective: event.effectiveDirective,
        blockedURI: event.blockedURI,
        sourceFile: event.sourceFile,
      });
    });
  });

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  return {
    async assertClean(route: string) {
      const captured = await page.evaluate(() => {
        const win = window as unknown as Record<string, RecordedCspViolation[] | undefined>;
        const list = win.__cspViolations ?? [];
        win.__cspViolations = [];
        return list;
      });
      runtimeViolations.push(...captured);
      expect(runtimeViolations, `Expected zero CSP violations on ${route}`).toEqual([]);
      expect(pageErrors, `Expected zero uncaught page errors on ${route}`).toEqual([]);
    },
  };
}

interface A11yRouteCase {
  path: string;
  waitForToolReady?: boolean;
}

const A11Y_ROUTES: readonly A11yRouteCase[] = [
  { path: "/" },
  { path: "/en" },
  { path: "/category/dev" },
  { path: "/en/category/dev" },
  { path: "/search" },
  { path: "/en/search" },
  { path: "/changelog" },
  { path: "/tools/base64", waitForToolReady: true },
  { path: "/en/tools/base64", waitForToolReady: true },
  { path: "/tools/cable-ampacity", waitForToolReady: true },
  { path: "/en/tools/cable-ampacity", waitForToolReady: true },
];

test.describe("WCAG 2.0/2.1 A & AA accessibility gate", () => {
  for (const routeCase of A11Y_ROUTES) {
    test(`${routeCase.path} has zero serious/critical WCAG A/AA violations and zero CSP/page errors`, async ({
      page,
    }) => {
      await page.route("**/api/stats/events", (route) => route.fulfill({ status: 204 }));
      const guard = await attachRuntimeGuard(page);

      const response = await page.goto(routeCase.path);
      expect(response?.status(), `Expected 200 on ${routeCase.path}`).toBe(200);

      if (routeCase.waitForToolReady) {
        await expect(page.locator('[data-tool-ready="true"]')).toHaveCount(1);
      }

      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact && BLOCKING_IMPACTS.has(violation.impact)
      );

      const summary = blocking.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.description,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          failureSummary: node.failureSummary,
        })),
      }));

      expect(
        blocking,
        `WCAG serious/critical violations on ${routeCase.path}:\n${JSON.stringify(summary, null, 2)}`
      ).toEqual([]);

      await guard.assertClean(routeCase.path);
    });
  }

  test("dark theme on / and /tools/cable-ampacity has zero serious/critical WCAG A/AA violations", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.route("**/api/stats/events", (route) => route.fulfill({ status: 204 }));
    const guard = await attachRuntimeGuard(page);

    for (const path of ["/", "/tools/cable-ampacity"]) {
      await page.goto(path);
      if (path.startsWith("/tools/")) {
        await expect(page.locator('[data-tool-ready="true"]')).toHaveCount(1);
      }
      if ((await page.locator("html").getAttribute("data-theme")) !== "dark") {
        await page.getByRole("button", { name: "切换主题" }).click();
        await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      }
      await expect(page.locator(".app-shell")).toHaveCSS("background-color", "rgb(11, 18, 32)");

      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      const blocking = results.violations.filter(
        (violation) => violation.impact && BLOCKING_IMPACTS.has(violation.impact)
      );
      expect(
        blocking,
        `WCAG serious/critical violations in dark theme on ${path}:\n${JSON.stringify(
          blocking.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.failureSummary) })),
          null,
          2
        )}`
      ).toEqual([]);
      await guard.assertClean(`${path} (dark)`);
    }
  });
});
