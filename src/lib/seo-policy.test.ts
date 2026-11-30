import { describe, expect, it } from "vitest";
import sitemap from "../../app/sitemap";
import { toolRobots } from "@/lib/seo-policy";
import { toolRegistry } from "@/lib/tool-registry";
import { metadata as searchMetadata } from "../../app/(shell)/search/page";

describe("SEO index boundary", () => {
  it("marks catalog-only tools noindex,follow and leaves others indexable", () => {
    for (const tool of toolRegistry.all()) {
      if (tool.coverage === "catalog-only") expect(toolRobots(tool)).toEqual({ index: false, follow: true });
      else expect(toolRobots(tool)).toBeUndefined();
    }
  });

  it("keeps catalog-only tools and /search out of the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith("/search"))).toBe(false);
    expect(urls.some((url) => url.endsWith("/changelog"))).toBe(true);
    for (const tool of toolRegistry.all()) {
      expect(urls.some((url) => url.endsWith(`/tools/${tool.slug}`))).toBe(tool.coverage !== "catalog-only");
    }
  });

  it("marks the search page noindex,follow", () => {
    expect(searchMetadata.robots).toEqual({ index: false, follow: true });
  });
});
