import { describe, expect, it, vi } from "vitest";
import type { Locale } from "@/i18n/locales";

const mockSearch = { current: "" };

vi.mock("next/navigation", () => ({
  usePathname: () => "/tools/bmi",
  useSearchParams: () => new URLSearchParams(mockSearch.current),
  useRouter: () => ({ push: vi.fn() }),
}));

import { renderToStaticMarkup } from "react-dom/server";
import { getMessages } from "@/i18n/messages";
import { LanguageSwitcher, localeSwitchHref } from "./language-switcher";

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

  it("carries the current query string over to the other language", () => {
    // 规格 #93 用户故事 18：英文站搜索后的查询串要能在切换语言后保留与回显。
    mockSearch.current = "q=base64";
    try {
      expect(renderSwitcher("zh-CN")).toContain('href="/en/tools/bmi?q=base64"');
      expect(renderSwitcher("en")).toContain('href="/tools/bmi?q=base64"');
    } finally {
      mockSearch.current = "";
    }
  });
});

// 目标地址只有一处计算（localeSwitchHref），切换器与首帧回退共用它。
describe("localeSwitchHref", () => {
  it("strips the source prefix and applies the target one", () => {
    expect(localeSwitchHref("zh-CN", "/tools/bmi", "")).toBe("/en/tools/bmi");
    expect(localeSwitchHref("en", "/en/tools/bmi", "")).toBe("/tools/bmi");
  });

  it("keeps the root without a trailing slash", () => {
    expect(localeSwitchHref("zh-CN", "/", "")).toBe("/en");
    expect(localeSwitchHref("en", "/en", "")).toBe("/");
  });

  it("appends a query string verbatim, with or without a leading question mark", () => {
    expect(localeSwitchHref("zh-CN", "/search", "q=base64")).toBe("/en/search?q=base64");
    expect(localeSwitchHref("en", "/en/search", "?q=base64")).toBe("/search?q=base64");
  });

  it("drops the query string when falling back to the target home", () => {
    // /changelog 只有中文：从中文页切到英文时回英文首页，首页不认 ?q=。
    expect(localeSwitchHref("zh-CN", "/changelog", "q=x")).toBe("/en");
  });

  it("falls back from an unprefixed /en/changelog too, since that page does not exist", () => {
    // 拼错的英文地址也会走到切换器：目标语言中文有 /changelog，保留它。
    expect(localeSwitchHref("en", "/en/changelog", "q=x")).toBe("/changelog?q=x");
  });
});
