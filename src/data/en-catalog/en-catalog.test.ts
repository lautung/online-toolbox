import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { enCategoryCopy } from "@/data/categories.en";
import { enToolCopy, enToolCopyFor } from "@/data/en-catalog";
import { checkEnCategoryCopy, checkEnToolCopy, containsCjk } from "@/data/en-catalog/validate";
import { expandedToolSeeds } from "@/data/expanded-tool-seeds";
import { filterTools } from "@/lib/tool-search";
import { toDirectorySummaries } from "@/lib/tool-summary";
import { toolRegistry } from "@/lib/tool-registry";

// 双语目录的完整性 seam（ticket #95）：只断言对外可观察的事实——每个 slug
// 两种语言的名称/简介/关键词都非空，英文侧无中文残留且符合长度上限。
// 中文目录（expanded-tool-seeds.ts）在本票中保持不变。
const slugs = expandedToolSeeds.map((seed) => seed.slug);

describe("bilingual catalog completeness", () => {
  it("covers every catalog slug in English and keeps no extras", () => {
    expect(Object.keys(enToolCopy).sort()).toEqual([...slugs].sort());
  });

  it("gives every tool a non-empty title, description, and keyword list in both languages", () => {
    for (const tool of toolRegistry.all()) {
      expect(tool.title.trim(), tool.slug).not.toBe("");
      expect(tool.description.trim(), tool.slug).not.toBe("");
      expect(tool.keywords.length, tool.slug).toBeGreaterThan(0);

      const en = enToolCopyFor(tool.slug);
      expect(en.title.trim(), tool.slug).not.toBe("");
      expect(en.description.trim(), tool.slug).not.toBe("");
      expect(en.keywords.length, tool.slug).toBeGreaterThan(0);
    }
  });

  it("passes the English copy self-check for every tool and category", () => {
    const errors = [
      ...Object.entries(enToolCopy).flatMap(([slug, copy]) => checkEnToolCopy(slug, copy)),
      ...Object.entries(enCategoryCopy).flatMap(([id, copy]) => checkEnCategoryCopy(id, copy)),
    ];
    expect(errors).toEqual([]);
  });

  it("covers all 13 categories", () => {
    expect(Object.keys(enCategoryCopy).sort()).toEqual(categories.map((c) => c.id).sort());
  });

  it("keeps English keywords free of Chinese characters", () => {
    for (const [slug, copy] of Object.entries(enToolCopy)) {
      for (const keyword of copy.keywords) {
        expect(containsCjk(keyword), `${slug}: ${keyword}`).toBe(false);
      }
    }
  });

  it("keeps English keywords free of stopword-only entries", () => {
    const stopwords = new Set([
      "a",
      "an",
      "the",
      "and",
      "for",
      "in",
      "of",
      "with",
      "on",
      "by",
      "to",
    ]);
    for (const [slug, copy] of Object.entries(enToolCopy)) {
      for (const keyword of copy.keywords) {
        expect(stopwords.has(keyword.toLowerCase()), `${slug}: ${keyword}`).toBe(false);
      }
    }
  });
});

describe("English search recall", () => {
  it("finds tools by their English names and keywords", () => {
    const summaries = toDirectorySummaries(toolRegistry.all(), "en");
    expect(filterTools(summaries, "base64").map((tool) => tool.slug)).toContain("base64");
    expect(filterTools(summaries, "voltage drop").map((tool) => tool.slug)).toContain(
      "voltage-drop"
    );
    expect(filterTools(summaries, "ampacity").map((tool) => tool.slug)).toContain("cable-ampacity");
  });

  it("does not match Chinese queries against the English catalog", () => {
    // 英文站的关键词只含英文词（spec 的关键取舍），因此中文查询不应在英文站
    // 命中——中文召回由中文站自己的关键词负责。
    const summaries = toDirectorySummaries(toolRegistry.all(), "en");
    expect(filterTools(summaries, "平方线")).toHaveLength(0);
  });
});

describe("English copy lookup", () => {
  it("throws instead of silently falling back when a slug has no English copy", () => {
    expect(() => enToolCopyFor("not-a-real-slug")).toThrow(/英文目录缺少工具文案/);
  });
});
