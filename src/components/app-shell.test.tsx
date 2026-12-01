import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";
import { AppShell } from "./app-shell";
import { ThemeProvider } from "./theme-provider";

function firstTag(html: string, tagName: string): string {
  const match = new RegExp(`<${tagName}\\b[^>]*>`).exec(html);
  if (!match) throw new Error(`missing <${tagName}>`);
  return match[0];
}

describe("AppShell accessibility baseline", () => {
  it("offers a skip link to the focusable main content before the topbar", () => {
    const html = renderToStaticMarkup(
      <ThemeProvider>
        <AppShell messages={getMessages("zh-CN")} shell={shellDataFor("zh-CN")}>
          <p>页面内容</p>
        </AppShell>
      </ThemeProvider>
    );

    expect(firstTag(html, "a")).toContain('class="skip-link"');
    expect(firstTag(html, "a")).toContain('href="#main-content"');
    expect(html.indexOf('class="skip-link"')).toBeLessThan(html.indexOf("<header"));

    const main = firstTag(html, "main");
    expect(main).toContain('id="main-content"');
    expect(main).toContain('tabindex="-1"');
  });

  it("keeps main content interactive while the mobile drawer is closed", () => {
    const html = renderToStaticMarkup(
      <ThemeProvider>
        <AppShell messages={getMessages("zh-CN")} shell={shellDataFor("zh-CN")}>
          <p>页面内容</p>
        </AppShell>
      </ThemeProvider>
    );

    const main = firstTag(html, "main");
    expect(main).not.toContain("inert");
    expect(main).not.toContain("aria-hidden");
  });

  it("gives the brand link an accessible name even when its text label is hidden on mobile", () => {
    const html = renderToStaticMarkup(
      <ThemeProvider>
        <AppShell messages={getMessages("zh-CN")} shell={shellDataFor("zh-CN")}>
          <p>页面内容</p>
        </AppShell>
      </ThemeProvider>
    );

    const brandLink = /<a\b[^>]*class="brand-area"[^>]*>/.exec(html)?.[0] ?? "";
    expect(brandLink).toContain('aria-label="工具箱"');
  });
});
