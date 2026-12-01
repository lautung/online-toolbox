import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { localeHref, locales } from "@/i18n/locales";
import { isToolIndexable } from "@/lib/seo-policy";
import { resolveSiteUrl } from "@/lib/site-url";
import { toolRegistry } from "@/lib/tool-registry";

export const dynamic = "force-static";

const siteUrl = resolveSiteUrl();

type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * 站点地图（docs/adr/0007、Q8）：每种**界面语言**各出一条 URL，并互相声明
 * `alternates.languages`（含 `x-default` → 默认语言），让两个语言版本不互抢
 * 排名。`catalog-only` 工具与 `/search` 依 ADR-0006 在两种语言里都不收录。
 */
function withLocales(
  path: string,
  changeFrequency: "weekly" | "monthly",
  priority: number,
  onlyLocales: readonly string[] = locales
): SitemapEntry[] {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[locale] = `${siteUrl}${localeHref(locale, path)}`;
  languages["x-default"] = `${siteUrl}${localeHref("zh-CN", path)}`;

  const lastModified = new Date();
  return locales
    .filter((locale) => onlyLocales.includes(locale))
    .map((locale) => ({
      url: `${siteUrl}${localeHref(locale, path)}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...withLocales("/", "weekly", 1),
    // 英文站这一期不提供更新日志（docs/adr/0007）。
    ...withLocales("/changelog", "weekly", 0.7, ["zh-CN"]),
    ...categories.flatMap((category) => withLocales(`/category/${category.id}`, "monthly", 0.7)),
    ...toolRegistry
      .all()
      .filter(isToolIndexable)
      .flatMap((tool) => withLocales(`/tools/${tool.slug}`, "monthly", tool.featured ? 0.8 : 0.6)),
  ];
}
