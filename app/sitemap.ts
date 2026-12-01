import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { hasChangelog, localeHref, locales, type Locale } from "@/i18n/locales";
import { languageAlternates } from "@/i18n/metadata";
import { isToolIndexable } from "@/lib/seo-policy";
import { resolveSiteUrl } from "@/lib/site-url";
import { toolRegistry } from "@/lib/tool-registry";

export const dynamic = "force-static";

const siteUrl = resolveSiteUrl();

type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * 站点地图（docs/adr/0007、Q8）：每组页面为**实际存在**的每种界面语言各出一条
 * URL，并互相声明 `alternates.languages`（含 `x-default` → 默认语言），让两个
 * 语言版本不互抢排名。
 *
 * `availableLocales` 是这一组页面真实存在的语言：英文站这一期没有更新日志，
 * 因此 `/changelog` 只传 `["zh-CN"]`，条目里就不会出现指向 `/en/changelog` 的
 * 替代页。`catalog-only` 工具与 `/search` 依 ADR-0006 在两种语言里都不收录。
 */
function withLocales(
  path: string,
  changeFrequency: "weekly" | "monthly",
  priority: number,
  availableLocales: readonly Locale[] = locales
): SitemapEntry[] {
  const languages: Record<string, string> = {};
  for (const [lang, href] of Object.entries(languageAlternates(path, availableLocales))) {
    languages[lang] = `${siteUrl}${href}`;
  }

  const lastModified = new Date();
  return availableLocales.map((locale) => ({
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
    // 英文站这一期不提供更新日志（docs/adr/0007）；可用语言集中在 locales.ts。
    ...withLocales("/changelog", "weekly", 0.7, locales.filter(hasChangelog)),
    ...categories.flatMap((category) => withLocales(`/category/${category.id}`, "monthly", 0.7)),
    ...toolRegistry
      .all()
      .filter(isToolIndexable)
      .flatMap((tool) => withLocales(`/tools/${tool.slug}`, "monthly", tool.featured ? 0.8 : 0.6)),
  ];
}
