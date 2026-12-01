import { expect, type BrowserContext, type Page } from "@playwright/test";

export interface RecordedCspViolation {
  violatedDirective: string;
  effectiveDirective: string;
  blockedURI: string;
  sourceFile: string;
}

// 工具页就绪等待（issue #79 + #85）：工具组按需加载时，工具内容的 SSR HTML
// 在 chunk 下载并水合前就可见，但交互处理器尚未挂上——只用可见性判断会在
// 水合前点击并静默失效。`data-tool-ready` 只在当前组水合后出现，用它作
// 唯一的确定性就绪信号。
export async function gotoTool(page: Page, slug: string): Promise<void> {
  await page.goto(`/tools/${slug}`);
  await expect(page.locator('[data-tool-ready="true"]')).toHaveCount(1);
}

export async function muteStats(target: Page | BrowserContext): Promise<void> {
  await target.route("**/api/stats/events", (route) => route.fulfill({ status: 204 }));
}

export async function attachRuntimeGuard(page: Page) {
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
    async assertClean(context?: string) {
      const captured = await page.evaluate(() => {
        const win = window as unknown as Record<string, RecordedCspViolation[] | undefined>;
        const list = win.__cspViolations ?? [];
        win.__cspViolations = [];
        return list;
      });
      runtimeViolations.push(...captured);
      const suffix = context ? ` on ${context}` : "";
      expect(runtimeViolations, `Expected zero CSP violations${suffix}`).toEqual([]);
      expect(pageErrors, `Expected zero uncaught page errors${suffix}`).toEqual([]);
    },
  };
}
