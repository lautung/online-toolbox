// 全站外壳数据（issue #34）：侧边栏分类项与工具 slug → 分类映射。
// 在服务端（layout / not-found）构建一次，以 props 传给客户端外壳，
// 避免客户端组件直接引入整个工具目录。
//
// 双语改造（docs/adr/0007）：每种**界面语言**各构建一份，分类标签经
// `categoryView` 取词；外壳额外只多带一个 `locale` 字符串，链接前缀由
// `localeHref` 在渲染时添加。
import packageJson from "../../package.json";
import { categories } from "@/data/categories";
import type { IconKey } from "@/data/types";
import { categoryView } from "@/i18n/category-view";
import { locales, type Locale } from "@/i18n/locales";
import { toolRegistry } from "@/lib/tool-registry";

export interface SidebarCategoryItem {
  readonly id: string;
  readonly label: string;
  readonly icon: IconKey;
  readonly count: number;
}

// layout → AppShell → SidebarNav 结伴传递的三份外壳数据捆为一个类型，
// 消掉调用点的多 props，并确保跨边界数据仅含可序列化原始值。
export interface ShellData {
  readonly locale: Locale;
  readonly sidebarCategories: readonly SidebarCategoryItem[];
  readonly toolCategoryBySlug: Readonly<Record<string, string>>;
  readonly version: string;
}

// 工具页按所属分类高亮侧边栏（issue #34 决策 4）。该映射与语言无关：
// slug 与分类 id 都是稳定标识，只有标签需要翻译。
const toolCategoryBySlug: Readonly<Record<string, string>> = Object.fromEntries(
  toolRegistry.all().map((tool) => [tool.slug, tool.category])
);

function buildShellData(locale: Locale): ShellData {
  return {
    locale,
    sidebarCategories: categories.map((category) => ({
      id: category.id,
      icon: category.icon,
      label: categoryView(category, locale).label,
      count: toolRegistry.categoryCount(category.id),
    })),
    toolCategoryBySlug,
    version: packageJson.version,
  };
}

const shellDataByLocale = Object.fromEntries(
  locales.map((locale) => [locale, buildShellData(locale)])
) as Record<Locale, ShellData>;

export function shellDataFor(locale: Locale): ShellData {
  return shellDataByLocale[locale];
}
