import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

// 首页语言提示是客户端组件：服务端渲染时它总是返回 null，因此无法从
// 静态 HTML 观察「是否挂载」。这里把它替换成标记元素，在页面 seam 上
// 断言「只有首页组合了它」，而不是去测组件内部。
vi.mock("@/components/locale-hint", () => ({
  LocaleHint: () => <span data-locale-hint="" />,
}));

import { renderCategory, renderDirectorySearch, renderHome, renderTool } from "./page-views";

// 页面 seam（docs/adr/0007）：工作区仍是中文，英文工具页必须在服务端
// 渲染一句可见说明，中文页不能出现。这里用 renderToStaticMarkup——不执行
// 任何客户端 JS 的服务端渲染——验证「未启用 JS 时也可见」这一契约。
function noteTag(html: string): string {
  return /<p class="tool-language-note"[^>]*>/.exec(html)?.[0] ?? "";
}

describe("tool page workspace notice", () => {
  it("renders the Chinese-only workspace notice on an English tool page", () => {
    const html = renderToStaticMarkup(renderTool("en", "json"));

    expect(noteTag(html)).not.toBe("");
    expect(html).toContain("currently available in Chinese only");
  });

  it("omits the notice on a Chinese tool page", () => {
    const html = renderToStaticMarkup(renderTool("zh-CN", "json"));

    expect(html).not.toContain("tool-language-note");
    expect(html).not.toContain("currently available in Chinese only");
  });

  it("declares the notice in the page language so screen readers pronounce it correctly", () => {
    const html = renderToStaticMarkup(renderTool("en", "json"));

    expect(noteTag(html)).not.toContain('lang="zh-CN"');
  });
});

describe("home locale hint mount", () => {
  it("mounts the hint on the home page", () => {
    expect(renderToStaticMarkup(renderHome("zh-CN"))).toContain("data-locale-hint");
    expect(renderToStaticMarkup(renderHome("en"))).toContain("data-locale-hint");
  });

  it("keeps the hint off category, search, and tool pages", () => {
    expect(renderToStaticMarkup(renderCategory("zh-CN", "pdf"))).not.toContain("data-locale-hint");
    expect(renderToStaticMarkup(renderCategory("en", "pdf"))).not.toContain("data-locale-hint");
    expect(renderToStaticMarkup(renderDirectorySearch("en"))).not.toContain("data-locale-hint");
    expect(renderToStaticMarkup(renderTool("en", "json"))).not.toContain("data-locale-hint");
  });
});
