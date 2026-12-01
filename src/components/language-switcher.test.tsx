import { describe, expect, it, vi } from "vitest";
import type { Locale } from "@/i18n/locales";

vi.mock("next/navigation", () => ({
  usePathname: () => "/tools/bmi",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { renderToStaticMarkup } from "react-dom/server";
import { getMessages } from "@/i18n/messages";
import { LanguageSwitcher } from "./language-switcher";

function renderSwitcher(locale: Locale) {
  return renderToStaticMarkup(<LanguageSwitcher locale={locale} messages={getMessages(locale)} />);
}

describe("LanguageSwitcher", () => {
  it("links the Chinese page to its English counterpart at the same path", () => {
    const html = renderSwitcher("zh-CN");
    expect(html).toContain('href="/en/tools/bmi"');
    expect(html).toContain('hrefLang="en"');
    expect(html).toContain("English");
  });

  it("links the English page back to the un-prefixed Chinese path", () => {
    const html = renderSwitcher("en");
    expect(html).toContain('href="/tools/bmi"');
    expect(html).toContain('hrefLang="zh-CN"');
    expect(html).toContain("中文");
  });

  it("renders a crawlable anchor rather than a JavaScript button", () => {
    expect(renderSwitcher("zh-CN")).toMatch(/<a\b[^>]*class="top-action language-switch"/);
  });
});
