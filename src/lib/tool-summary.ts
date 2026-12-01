import type { ToolDefinition } from "@/data/types";
import type { Locale } from "@/i18n/locales";
import { toolView } from "@/i18n/tool-view";

// 服务端 → 客户端的精简工具摘要（issue #80）：页面在服务端按当前**界面语言**
// 解析文案并裁剪（docs/adr/0007），客户端只收到一种语言的字符串，不会因此
// 多背一份目录文案，也不再携带 SEO/执行器等无关字段。
export type HomeToolSummary = Pick<ToolDefinition, "id" | "slug" | "icon" | "color"> & {
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly categoryLabel: string;
};

export type DirectoryToolSummary = Pick<ToolDefinition, "id" | "slug" | "icon" | "color"> & {
  readonly title: string;
  readonly description: string;
  readonly categoryLabel: string;
  readonly keywords: readonly string[];
};

export function toHomeSummaries(
  tools: readonly ToolDefinition[],
  locale: Locale
): HomeToolSummary[] {
  return tools.map((tool) => {
    const view = toolView(tool, locale);
    return {
      id: tool.id,
      slug: tool.slug,
      title: view.title,
      shortTitle: view.shortTitle,
      description: view.description,
      categoryLabel: view.categoryLabel,
      icon: tool.icon,
      color: tool.color,
    };
  });
}

export function toDirectorySummaries(
  tools: readonly ToolDefinition[],
  locale: Locale
): DirectoryToolSummary[] {
  return tools.map((tool) => {
    const view = toolView(tool, locale);
    return {
      id: tool.id,
      slug: tool.slug,
      title: view.title,
      description: view.description,
      categoryLabel: view.categoryLabel,
      keywords: view.keywords,
      icon: tool.icon,
      color: tool.color,
    };
  });
}
