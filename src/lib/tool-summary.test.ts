import { describe, expect, it } from "vitest";
import { toolRegistry } from "./tool-registry";
import { toDirectorySummaries, toHomeSummaries } from "./tool-summary";

describe("tool summaries", () => {
  it("home summaries keep catalog order and only display fields", () => {
    const summaries = toHomeSummaries(toolRegistry.all(), "zh-CN");
    expect(summaries.map((tool) => tool.id)).toEqual(toolRegistry.all().map((tool) => tool.id));
    expect(Object.keys(summaries[0]).sort()).toEqual([
      "categoryLabel",
      "color",
      "description",
      "icon",
      "id",
      "shortTitle",
      "slug",
      "title",
    ]);
  });

  it("directory summaries carry search fields but no seo or executor data", () => {
    const summaries = toDirectorySummaries(toolRegistry.all(), "zh-CN");
    expect(Object.keys(summaries[0]).sort()).toEqual([
      "categoryLabel",
      "color",
      "description",
      "icon",
      "id",
      "keywords",
      "slug",
      "title",
    ]);
    expect(JSON.stringify(summaries)).not.toContain(toolRegistry.all()[0].seoDescription);
  });
});
