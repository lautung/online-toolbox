import { expect, type Page } from "@playwright/test";

// 工具页就绪等待（issue #79 + #85）：工具组按需加载时，工具内容的 SSR HTML
// 在 chunk 下载并水合前就可见，但交互处理器尚未挂上——只用可见性判断会在
// 水合前点击并静默失效。`data-tool-ready` 只在当前组水合后出现，用它作
// 唯一的确定性就绪信号。
export async function gotoTool(page: Page, slug: string): Promise<void> {
  await page.goto(`/tools/${slug}`);
  await expect(page.locator('[data-tool-ready="true"]')).toHaveCount(1);
}
