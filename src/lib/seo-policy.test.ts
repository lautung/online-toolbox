import { describe, expect, it } from "vitest";
import sitemap from "../../app/sitemap";
import { searchMetadata, toolMetadata } from "@/lib/page-views";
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

  it("marks the search page noindex,follow in both languages", () => {
    for (const locale of ["zh-CN", "en"] as const) {
      expect(searchMetadata(locale).robots).toEqual({ index: false, follow: true });
    }
  });
});
