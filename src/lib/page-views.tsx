import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChangelogPageView } from "@/components/changelog-page-view";
import { DirectoryClient } from "@/components/directory-client";
import { HomeClient } from "@/components/home-client";
import { ToolPage } from "@/components/tool-page";
import { categories, getCategory } from "@/data/categories";
import { categoryView } from "@/i18n/category-view";
import { alternatesFor, openGraphLocale } from "@/i18n/metadata";
import { formatMessage, getMessages } from "@/i18n/messages";
import { hasChangelog, localeHref, locales, type Locale } from "@/i18n/locales";
import { toolView } from "@/i18n/tool-view";
import { NOINDEX_ROBOTS, toolRobots } from "@/lib/seo-policy";
import { toolRegistry } from "@/lib/tool-registry";
import { toDirectorySummaries, toHomeSummaries } from "@/lib/tool-summary";

export function homeMetadata(locale: Locale): Metadata {
  const t = getMessages(locale);
  return {
    title: t.meta.homeTitle,
    description: t.meta.defaultDescription,
    alternates: alternatesFor(locale, "/"),
  };
}

export function renderHome(locale: Locale) {
  return (
    <HomeClient
      locale={locale}
      messages={getMessages(locale)}
      tools={toHomeSummaries(toolRegistry.all(), locale)}
    />
  );
}

export function searchMetadata(locale: Locale): Metadata {
  const t = getMessages(locale);
  const title = t.directory.searchLabel;
  // 中文描述必须与改版前逐字一致（搜索引擎与分享卡片已缓存旧文本）；
  // 不要从 placeholder 拼句，那会改掉既有 meta description。
  const description = t.directory.searchMetaDescription;
  const path = "/search";
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    robots: NOINDEX_ROBOTS,
    openGraph: {
      title,
      description,
      type: "website",
      locale: openGraphLocale(locale),
      url: localeHref(locale, path),
    },
  };
}

export function renderDirectorySearch(locale: Locale) {
  const t = getMessages(locale);
  return (
    <DirectoryClient
      description={formatMessage(t.directory.searchIntro, {
        count: toolRegistry.all().length,
      })}
      heading={t.directory.searchLabel}
      locale={locale}
      messages={t}
      syncQueryFromUrl
      tools={toDirectorySummaries(toolRegistry.all(), locale)}
    />
  );
}

export function categoryStaticParams() {
  return categories.map((category) => ({ slug: category.id }));
}

export function categoryMetadata(locale: Locale, slug: string): Metadata {
  const category = getCategory(slug);
  if (!category) return {};
  const view = categoryView(category, locale);
  const description = `${view.description}${getMessages(locale).meta.categoryMetaSuffix}`;
  const path = `/category/${category.id}`;
  return {
    title: view.label,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: view.label,
      description,
      type: "website",
      locale: openGraphLocale(locale),
      url: localeHref(locale, path),
    },
  };
}

export function renderCategory(locale: Locale, slug: string) {
  const category = getCategory(slug);
  if (!category) notFound();
  const t = getMessages(locale);
  const view = categoryView(category, locale);
  return (
    <DirectoryClient
      description={view.description}
      heading={view.label}
      locale={locale}
      messages={t}
      tools={toDirectorySummaries(toolRegistry.byCategory(category.id), locale)}
    />
  );
}

export function toolStaticParams() {
  return toolRegistry.all().map((tool) => ({ slug: tool.slug }));
}

export function toolMetadata(locale: Locale, slug: string): Metadata {
  const tool = toolRegistry.getBySlug(slug);
  if (!tool) return {};
  const view = toolView(tool, locale);
  const path = `/tools/${tool.slug}`;
  return {
    title: view.seoTitle,
    description: view.seoDescription,
    keywords: [...view.keywords],
    alternates: alternatesFor(locale, path),
    robots: toolRobots(tool),
    openGraph: {
      title: view.seoTitle,
      description: view.seoDescription,
      type: "website",
      locale: openGraphLocale(locale),
      url: localeHref(locale, path),
    },
  };
}

export function renderTool(locale: Locale, slug: string) {
  const tool = toolRegistry.getBySlug(slug);
  if (!tool) notFound();
  const relatedTools = toolRegistry
    .byCategory(tool.category)
    .filter((candidate) => candidate.slug !== tool.slug);
  return (
    <ToolPage
      locale={locale}
      messages={getMessages(locale)}
      relatedTools={relatedTools}
      tool={tool}
    />
  );
}

export function renderChangelog(locale: Locale) {
  return <ChangelogPageView locale={locale} messages={getMessages(locale)} />;
}

/**
 * 更新日志的元数据（ticket #96）：英文站这一期没有该页，因此该页的语言集合
 * 只有中文——canonical 与 hreflang 都不得出现 `/en/changelog`。
 */
export function changelogMetadata(locale: Locale): Metadata {
  const title = "更新日志";
  const description = "查看在线工具箱各对外版本的版本号、发布日期及功能演进记录。";
  return {
    title,
    description,
    alternates: alternatesFor(locale, "/changelog", locales.filter(hasChangelog)),
    openGraph: {
      title,
      description,
      type: "website",
      locale: openGraphLocale(locale),
      url: localeHref(locale, "/changelog"),
    },
  };
}
