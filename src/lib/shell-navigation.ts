// 全站外壳导航规则（issue #34）：首页视图参数解析、侧栏路由高亮、
// 搜索跳转地址拼装与全站搜索快捷键。
//
// 双语改造（docs/adr/0007）：所有函数接收的是**无语言前缀的站内路径**，
// 地址出口统一经 `localeHref` 加前缀，调用点因此不必到处判断语言。
import { localeHref, type Locale } from "@/i18n/locales";

export type HomeView = "all" | "favorites" | "recent";

export function parseHomeViewParam(value: string | null | undefined): HomeView {
  return value === "favorites" || value === "recent" ? value : "all";
}

export function isSearchShortcut(event: {
  code: string;
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
}): boolean {
  const isK = event.key.toLowerCase() === "k" || event.code === "KeyK";
  return (event.ctrlKey || event.metaKey) && isK;
}

export function activeCategoryFor(
  pathname: string,
  toolCategoryBySlug: Readonly<Record<string, string>>
): string | undefined {
  const categoryMatch = /^\/category\/([^/]+)$/.exec(pathname);
  if (categoryMatch) return categoryMatch[1];
  const toolMatch = /^\/tools\/([^/]+)$/.exec(pathname);
  if (toolMatch) {
    const slug = toolMatch[1];
    return Object.prototype.hasOwnProperty.call(toolCategoryBySlug, slug)
      ? toolCategoryBySlug[slug]
      : undefined;
  }
  return undefined;
}

/** 某个界面语言下的搜索页地址（不带查询串），可安全用作 `<form action>`。 */
export function searchPath(locale: Locale): string {
  return localeHref(locale, "/search");
}

/** 站内搜索跳转地址；空查询返回 null，表示不应导航。 */
export function buildSearchHref(query: string, locale: Locale): string | null {
  const normalized = query.trim();
  return normalized ? `${searchPath(locale)}?q=${encodeURIComponent(normalized)}` : null;
}
