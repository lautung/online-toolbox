import type { Metadata } from "next";
import { defaultLocale, localeHref, locales, type Locale } from "./locales";

/**
 * 每个界面语言都可索引的页面都要自指 canonical，并把全部语言（含指向默认
 * 语言的 `x-default`）声明为 hreflang 替代页（docs/adr/0007、Q8）。
 * 路径参数永远是不带语言前缀的站内路径。
 */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const candidate of locales) languages[candidate] = localeHref(candidate, path);
  languages["x-default"] = localeHref(defaultLocale, path);
  return { canonical: localeHref(locale, path), languages };
}

/** `openGraph.locale` 的 BCP 47 形式在 Open Graph 里写作下划线。 */
export function openGraphLocale(locale: Locale): string {
  return locale === "zh-CN" ? "zh_CN" : "en_US";
}
