import { describe, expect, it } from "vitest";
import { alternatesFor, languageAlternates, openGraphLocale } from "./metadata";
import {
  defaultLocale,
  isLocale,
  localeHref,
  locales,
  otherLocale,
  splitLocalePath,
} from "./locales";
import { pick, sameForAllLocales, localized } from "./localized";
import { formatMessage, getMessages, messages } from "./messages";

describe("locale routing helpers", () => {
  it("keeps the default locale un-prefixed and prefixes every other locale", () => {
    expect(defaultLocale).toBe("zh-CN");
    expect(localeHref("zh-CN", "/tools/bmi")).toBe("/tools/bmi");
    expect(localeHref("en", "/tools/bmi")).toBe("/en/tools/bmi");
  });

  it("renders locale roots without a trailing slash", () => {
    expect(localeHref("zh-CN", "/")).toBe("/");
    expect(localeHref("en", "/")).toBe("/en");
  });

  it("normalizes paths missing a leading slash", () => {
    expect(localeHref("en", "search")).toBe("/en/search");
  });

  it("round-trips every locale through href and split", () => {
    for (const locale of locales) {
      const href = localeHref(locale, "/category/dev");
      expect(splitLocalePath(href)).toEqual({ locale, path: "/category/dev" });
    }
  });

  it("does not mistake a site path starting with /en for the English locale", () => {
    // `/engineering` 之类以 en 开头的站内路径不得被当成语言段切走。
    expect(splitLocalePath("/engineering")).toEqual({
      locale: "zh-CN",
      path: "/engineering",
    });
    expect(splitLocalePath("/en-engine")).toEqual({ locale: "zh-CN", path: "/en-engine" });
  });

  it("treats unknown prefixes as default-locale paths", () => {
    expect(splitLocalePath("/english/tools")).toEqual({
      locale: "zh-CN",
      path: "/english/tools",
    });
    expect(splitLocalePath("/en")).toEqual({ locale: "en", path: "/" });
  });

  it("recognises only supported locales and pairs them up", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(otherLocale("zh-CN")).toBe("en");
    expect(otherLocale("en")).toBe("zh-CN");
  });
});

describe("localized content", () => {
  it("requires both locales and never falls back silently", () => {
    const value = localized("中文", "English");
    expect(pick(value, "zh-CN")).toBe("中文");
    expect(pick(value, "en")).toBe("English");
    expect(Object.keys(value).sort()).toEqual(["en", "zh-CN"]);
  });

  it("can seed the same value for every locale during migration", () => {
    expect(sameForAllLocales("x")).toEqual({ "zh-CN": "x", en: "x" });
  });
});

describe("metadata alternates", () => {
  it("self-canonicalizes and declares every locale plus x-default", () => {
    expect(alternatesFor("zh-CN", "/tools/bmi")).toEqual({
      canonical: "/tools/bmi",
      languages: {
        "zh-CN": "/tools/bmi",
        en: "/en/tools/bmi",
        "x-default": "/tools/bmi",
      },
    });
    expect(alternatesFor("en", "/tools/bmi")?.canonical).toBe("/en/tools/bmi");
  });

  it("only declares languages the page actually exists in", () => {
    // 英文站这一期没有更新日志（docs/adr/0007），因此该页不得把 /en/changelog
    // 声明成替代页，只声明真实存在的语言。
    expect(languageAlternates("/changelog", ["zh-CN"])).toEqual({
      "zh-CN": "/changelog",
      "x-default": "/changelog",
    });
    expect(alternatesFor("zh-CN", "/changelog", ["zh-CN"])).toEqual({
      canonical: "/changelog",
      languages: { "zh-CN": "/changelog", "x-default": "/changelog" },
    });
  });

  it("maps locales to Open Graph locale identifiers", () => {
    expect(openGraphLocale("zh-CN")).toBe("zh_CN");
    expect(openGraphLocale("en")).toBe("en_US");
  });
});

describe("messages", () => {
  it("exposes the same serializable key shape for every locale", () => {
    const shape = (value: unknown): string[] =>
      Object.entries(value as Record<string, unknown>)
        .flatMap(([key, child]) =>
          child && typeof child === "object"
            ? shape(child).map((nested) => `${key}.${nested}`)
            : [key]
        )
        .sort();

    expect(shape(messages.en)).toEqual(shape(messages["zh-CN"]));
  });

  it("keeps every message a plain serializable value", () => {
    const collect = (value: unknown): unknown[] =>
      Object.values(value as Record<string, unknown>).flatMap((child) =>
        child && typeof child === "object" ? collect(child) : [child]
      );

    for (const locale of locales) {
      for (const leaf of collect(getMessages(locale))) {
        expect(typeof leaf).toBe("string");
      }
    }
  });

  it("interpolates {placeholder} values and leaves unknown ones intact", () => {
    expect(formatMessage("{count} 个工具", { count: 12 })).toBe("12 个工具");
    expect(formatMessage("“{query}”的结果", { query: "图片" })).toBe("“图片”的结果");
    expect(formatMessage("{missing} 保持原样", {})).toBe("{missing} 保持原样");
  });

  // 工作区仍是中文（docs/adr/0007）：说明只在「工作区不是页面语言」时出现，
  // 由文案数据表达——中文页用空串表示「没有这句」，英文页必须给出这句。
  it("carries the Chinese-only workspace notice only in the English messages", () => {
    expect(messages["zh-CN"].toolPage.workspaceChineseOnly).toBe("");
    expect(messages.en.toolPage.workspaceChineseOnly).toContain("Chinese only");
  });
});
