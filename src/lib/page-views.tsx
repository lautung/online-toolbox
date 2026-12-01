import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChangelogPageView } from "@/components/changelog-page-view";
import { DirectoryClient } from "@/components/directory-client";
import { HomeClient } from "@/components/home-client";
import { ToolPage } from "@/components/tool-page";
import { categories, getCategory } from "@/data/categories";
import { categoryView } from "@/i18n/category-view";
import { alternatesFor, openGraphLocale } from "@/i18n/metadata";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { toolView } from "@/i18n/tool-view";
import { NOINDEX_ROBOTS, toolRobots } from "@/lib/seo-policy";
import { toolRegistry } from "@/lib/tool-registry";
import { toDirectorySummaries, toHomeSummaries } from "@/lib/tool-summary";

export function homeMetadata(locale: Locale): Metadata {
  const t = getMessages(locale);
  return {
    title: locale === "zh-CN" ? "在线工具箱" : "Online Toolbox",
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
  const description = `${t.directory.searchPlaceholder}.`;
  return {
    title,
    description,
    alternates: alternatesFor(locale, "/search"),
    robots: NOINDEX_ROBOTS,
    openGraph: {
      title,
      description,
      type: "website",
      locale: openGraphLocale(locale),
      url: "/search",
    },
  };
}

export function renderDirectorySearch(locale: Locale) {
  const t = getMessages(locale);
  return (
    <DirectoryClient
      description={t.directory.searchPlaceholder}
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
  const t = getMessages(locale);
  const view = categoryView(category, locale);
  const description = `${view.description}${locale === "zh-CN" ? "，工具均在浏览器本地处理。" : ""}`;
  return {
    title: view.label,
    description,
    alternates: alternatesFor(locale, `/category/${category.id}`),
    openGraph: {
      title: view.label,
      description,
      type: "website",
      locale: openGraphLocale(locale),
      url: `/category/${category.id}`,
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
  return {
    title: view.seoTitle,
    description: view.seoDescription,
    keywords: [...view.keywords],
    alternates: alternatesFor(locale, `/tools/${tool.slug}`),
    robots: toolRobots(tool),
    openGraph: {
      title: view.seoTitle,
      description: view.seoDescription,
      type: "website",
      locale: openGraphLocale(locale),
      url: `/tools/${tool.slug}`,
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
