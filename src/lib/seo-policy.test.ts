import type { Metadata } from "next";
import { describe, expect, it } from "vitest";
import sitemap from "../../app/sitemap";
import { categories } from "@/data/categories";
import { categoryView } from "@/i18n/category-view";
import { toolView } from "@/i18n/tool-view";
import {
  categoryMetadata,
  changelogMetadata,
  homeMetadata,
  searchMetadata,
  toolMetadata,
} from "@/lib/page-views";
import { toolRobots } from "@/lib/seo-policy";
import { toolRegistry } from "@/lib/tool-registry";

describe("SEO index boundary", () => {
  it("marks catalog-only tools noindex,follow and leaves others indexable", () => {
    for (const tool of toolRegistry.all()) {
      if (tool.coverage === "catalog-only")
        expect(toolRobots(tool)).toEqual({ index: false, follow: true });
      else expect(toolRobots(tool)).toBeUndefined();
    }
  });

  it.each([
    ["catalog-only", { index: false, follow: true }],
    ["partial", undefined],
    ["full", undefined],
  ] as const)(
    "emits robots for real tool page metadata (coverage: %s)",
    async (coverage, expected) => {
      const tool = toolRegistry.all().find((candidate) => candidate.coverage === coverage);
      if (!tool) throw new Error(`目录中缺少 coverage=${coverage} 的工具`);

      const metadata = toolMetadata("zh-CN", tool.slug);

      expect(metadata.robots).toEqual(expected);
      expect(metadata.alternates?.canonical).toBe(`/tools/${tool.slug}`);
    }
  );

  it("gives every tool page a self-canonical plus hreflang alternates in both languages", () => {
    const metadata = toolMetadata("en", "json");
    expect(metadata.alternates?.canonical).toBe("/en/tools/json");
    expect(metadata.alternates?.languages).toEqual({
      "zh-CN": "/tools/json",
      en: "/en/tools/json",
      "x-default": "/tools/json",
    });
  });

  it("keeps catalog-only tools and /search out of the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith("/search"))).toBe(false);
    expect(urls.some((url) => url.endsWith("/changelog"))).toBe(true);
    for (const tool of toolRegistry.all()) {
      expect(urls.some((url) => url.endsWith(`/tools/${tool.slug}`))).toBe(
        tool.coverage !== "catalog-only"
      );
    }
  });

  it("lists both languages with hreflang alternates and no English changelog", () => {
    const entries = sitemap();
    const jsonEntries = entries.filter((entry) => entry.url.endsWith("/tools/json"));
    expect(jsonEntries).toHaveLength(2);
    expect(jsonEntries.some((entry) => entry.url.endsWith("/en/tools/json"))).toBe(true);
    for (const entry of jsonEntries) {
      expect(entry.alternates?.languages).toEqual({
        "zh-CN": expect.stringContaining("/tools/json"),
        en: expect.stringContaining("/en/tools/json"),
        "x-default": expect.stringContaining("/tools/json"),
      });
    }

    expect(entries.some((entry) => entry.url.endsWith("/en/changelog"))).toBe(false);
  });

  it("never advertises /en/changelog as an alternate on any sitemap entry", () => {
    const entries = sitemap();
    const changelogEntries = entries.filter((entry) => entry.url.endsWith("/changelog"));
    expect(changelogEntries).toHaveLength(1);

    const languages = changelogEntries[0]?.alternates?.languages ?? {};
    expect(Object.keys(languages)).toContain("zh-CN");
    expect(Object.keys(languages)).toContain("x-default");
    expect(Object.keys(languages)).not.toContain("en");
    expect(JSON.stringify(languages)).not.toContain("/en/changelog");
  });

  it("has no entry whose alternates point at a page we do not build", () => {
    const builtPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
    for (const entry of sitemap()) {
      for (const href of Object.values(entry.alternates?.languages ?? {})) {
        if (!href) throw new Error(`sitemap 条目 ${entry.url} 的替代页地址为空`);
        expect(builtPaths.has(new URL(href).pathname)).toBe(true);
      }
    }
  });

  it("gives the changelog page hreflang for every language it exists in, and no English alternate", () => {
    // The changelog route passes its own locale set, so the page must not claim
    // an English version (ticket #96: no /en/changelog this round).
    const zhChangelog = changelogMetadata("zh-CN");
    expect(zhChangelog.alternates?.canonical).toBe("/changelog");
    const languages = zhChangelog.alternates?.languages ?? {};
    expect(languages).not.toHaveProperty("en");
    expect(languages["zh-CN"]).toBe("/changelog");
    expect(languages["x-default"]).toBe("/changelog");
  });

  it("self-canonicalizes home, category and tool pages in both languages", () => {
    const pages: [string, Metadata["alternates"] | undefined][] = [
      ["/", homeMetadata("zh-CN").alternates],
      ["/en", homeMetadata("en").alternates],
      ["/category/pdf", categoryMetadata("zh-CN", "pdf").alternates],
      ["/en/category/pdf", categoryMetadata("en", "pdf").alternates],
      ["/tools/json", toolMetadata("zh-CN", "json").alternates],
      ["/en/tools/json", toolMetadata("en", "json").alternates],
    ];

    for (const [canonical, alternates] of pages) {
      expect(alternates?.canonical).toBe(canonical);
      expect(Object.keys(alternates?.languages ?? {}).sort()).toEqual(["en", "x-default", "zh-CN"]);
    }
  });

  it("prefixes the Open Graph url with the page's own language", () => {
    expect(toolMetadata("en", "json").openGraph?.url).toBe("/en/tools/json");
    expect(toolMetadata("zh-CN", "json").openGraph?.url).toBe("/tools/json");
    expect(categoryMetadata("en", "pdf").openGraph?.url).toBe("/en/category/pdf");
    expect(categoryMetadata("zh-CN", "pdf").openGraph?.url).toBe("/category/pdf");
    expect(searchMetadata("en").openGraph?.url).toBe("/en/search");
    expect(searchMetadata("zh-CN").openGraph?.url).toBe("/search");
  });

  it("marks the search page noindex,follow in both languages", () => {
    for (const locale of ["zh-CN", "en"] as const) {
      expect(searchMetadata(locale).robots).toEqual({ index: false, follow: true });
    }
  });

  it("keeps catalog-only tools noindex,follow in both languages", () => {
    const catalogOnly = toolRegistry.all().filter((tool) => tool.coverage === "catalog-only");
    expect(catalogOnly.length).toBeGreaterThan(0);
    for (const tool of catalogOnly) {
      for (const locale of ["zh-CN", "en"] as const) {
        expect(toolMetadata(locale, tool.slug).robots).toEqual({ index: false, follow: true });
      }
    }
  });

  it("sources title, description and Open Graph from the locale's own catalog copy", () => {
    // 结构断言，不复制文案常量：元数据必须取自 `toolView(..., locale)`，
    // 因此英文页拿到的是英文目录文案（英文目录落地后无需改本测试）。
    const tool = toolRegistry.all().find((candidate) => candidate.coverage !== "catalog-only");
    if (!tool) throw new Error("目录中缺少可索引工具");

    for (const locale of ["zh-CN", "en"] as const) {
      const view = toolView(tool, locale);
      const metadata = toolMetadata(locale, tool.slug);
      expect(metadata.title).toBe(view.seoTitle);
      expect(metadata.description).toBe(view.seoDescription);
      expect(metadata.openGraph?.title).toBe(view.seoTitle);
      expect(metadata.openGraph?.description).toBe(view.seoDescription);
    }

    const category = categories.find((candidate) => candidate.id === "pdf") ?? categories[0];
    for (const locale of ["zh-CN", "en"] as const) {
      const view = categoryView(category, locale);
      const metadata = categoryMetadata(locale, category.id);
      expect(metadata.title).toBe(view.label);
      expect(metadata.description).toContain(view.description);
      expect(metadata.openGraph?.title).toBe(view.label);
      expect(metadata.openGraph?.description).toContain(view.description);
    }
  });
});
