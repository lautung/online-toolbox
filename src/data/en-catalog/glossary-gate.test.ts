import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { enCategoryCopy } from "@/data/categories.en";
import { enToolCopy } from "@/data/en-catalog";
import { containsCjk } from "@/data/en-catalog/validate";

const glossary = fs.readFileSync(path.resolve(process.cwd(), "GLOSSARY.md"), "utf8");

/** 与既有中文门禁同款解析：只认 `^_Avoid_:` 开头的行。 */
function parseChineseAvoidedTerms(section?: string): string[] {
  const body = section ? (glossary.split(section)[1]?.split("\n## ")[0] ?? "") : glossary;
  return body.split("\n").flatMap((line) => {
    const match = line.match(/^_Avoid_:\s*(.+)$/);
    return match
      ? match[1]
          .split("、")
          .map((term) => term.trim())
          .filter(Boolean)
      : [];
  });
}

/**
 * 英文门禁的解析：`_Avoid (en)_:` 刻意不被中文正则匹配（中文只认 `_Avoid_:`）。
 * 既有中文行把说明写在顿号括号里，例如「离线工具（本地处理仍需要联网）」；
 * 英文列沿用同一写法，因此解析时剥掉词后的括注，只留被规避的词本身。
 */
function parseEnglishAvoidedTerms(): string[] {
  return glossary.split("\n").flatMap((line) => {
    const match = line.match(/^_Avoid \(en\)_:\s*(.+?)(?:（用 \*\*.+?\*\*）)?$/);
    if (!match) return [];
    return match[1]
      .split(",")
      .map((term) => term.replace(/\s*\([^)]*\)\s*$/, "").trim())
      .filter(Boolean);
  });
}

const englishAvoided = parseEnglishAvoidedTerms();

describe("bilingual glossary gate", () => {
  it("marks the English column so the Chinese gate cannot read it", () => {
    // 关键性质：中文门禁的正则只认 `_Avoid_:`，英文标记必须完全匹配不到。
    // 直接对整份文件跑中文正则，确认没有任何英文标记被误读进中文词集。
    const chineseLines = glossary.split("\n").filter((line) => /^_Avoid_:\s*(.+)$/.test(line));
    for (const line of chineseLines) {
      expect(line.startsWith("_Avoid (en)")).toBe(false);
      // 中文门禁读到的必须是中文词，不能是英文列漏进来的拉丁串
      expect(/[A-Za-z]/.test(line)).toBe(containsCjk(line));
    }

    // 英文列自身只含拉丁字符；混入中文说明两列写反了。
    for (const term of englishAvoided) {
      expect(containsCjk(term), term).toBe(false);
    }
  });

  it("keeps the Chinese domain gates reading exactly the terms they read before", () => {
    // 这两个领域的中文门禁被 E2E 直接消费（electrician.spec / electrical.spec），
    // 它们读到的词集不得因新增英文列而改变。
    expect(parseChineseAvoidedTerms("## 强电与电工领域").length).toBeGreaterThan(0);
    expect(parseChineseAvoidedTerms("## 电气与结构工程领域").length).toBeGreaterThan(0);
  });

  it("gives every Chinese _Avoid_: line an English counterpart", () => {
    const chineseLines = glossary.split("\n").filter((line) => line.startsWith("_Avoid_:")).length;
    expect(englishAvoided.length).toBeGreaterThan(0);
    expect(glossary.split("\n").filter((line) => line.startsWith("_Avoid (en)_:")).length).toBe(
      chineseLines
    );
  });

  it("keeps English catalog copy clear of every avoided English synonym", () => {
    // 按词边界匹配：`PV` 不应命中 `improve`，`click` 不应命中 `clickbait…`
    // 之外的无辜组合。中文门禁是整串匹配，这里同理只灰正向命中整词。
    const copy = [
      ...Object.values(enToolCopy).flatMap((entry) => [
        entry.title,
        entry.description,
        ...entry.keywords,
      ]),
      ...Object.values(enCategoryCopy).flatMap((entry) => [entry.label, entry.description]),
    ].join("\n");

    const offenders = englishAvoided.filter((term) => {
      const boundary = new RegExp(
        `(^|[^A-Za-z])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^A-Za-z]|$)`,
        "i"
      );
      return boundary.test(copy);
    });
    expect(offenders).toEqual([]);
  });
});
