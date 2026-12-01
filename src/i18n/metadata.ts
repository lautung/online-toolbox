import type { Metadata } from "next";
import { defaultLocale, localeHref, locales, type Locale } from "./locales";

/**
 * 页面实际存在的全部界面语言。默认是全部语言；页面集合有缺口时（英文站这一期
 * 没有更新日志）由调用点传入更小的集合，避免向搜索引擎声明并不存在的替代页。
 */
export type AvailableLocales = readonly Locale[];

/**
 * hreflang 替代页声明：只列出**真实存在**的语言，`x-default` 指向默认语言
 * （默认语言缺席时退到第一个可用语言）。
 */
export function languageAlternates(
  path: string,
  available: AvailableLocales = locales
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const candidate of available) languages[candidate] = localeHref(candidate, path);
  const xDefault = available.includes(defaultLocale) ? defaultLocale : available[0];
  if (xDefault) languages["x-default"] = localeHref(xDefault, path);
  return languages;
}

/**
 * 每个界面语言都可索引的页面都要自指 canonical，并把该页实际存在的全部语言
 * （含指向默认语言的 `x-default`）声明为 hreflang 替代页（docs/adr/0007、Q8）。
 * 路径参数永远是不带语言前缀的站内路径。
 */
export function alternatesFor(
  locale: Locale,
  path: string,
  available: AvailableLocales = locales
): Metadata["alternates"] {
  return { canonical: localeHref(locale, path), languages: languageAlternates(path, available) };
}

/** `openGraph.locale` 的 BCP 47 形式在 Open Graph 里写作下划线。 */
export function openGraphLocale(locale: Locale): string {
  return locale === "zh-CN" ? "zh_CN" : "en_US";
}
