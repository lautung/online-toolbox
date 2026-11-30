import type { ToolDefinition } from "@/data/types";

// 服务端 → 客户端的精简工具摘要（issue #80）：页面在服务端裁剪，
// 客户端视图不再直接引入全量工具目录，也不会携带 SEO/执行器等无关字段。
export type HomeToolSummary = Pick<
  ToolDefinition,
  "id" | "slug" | "title" | "shortTitle" | "description" | "categoryLabel" | "icon" | "color"
>;

export type DirectoryToolSummary = Pick<
  ToolDefinition,
  "id" | "slug" | "title" | "description" | "categoryLabel" | "keywords" | "icon" | "color"
>;

export function toHomeSummaries(tools: readonly ToolDefinition[]): HomeToolSummary[] {
  return tools.map((tool) => ({
    id: tool.id,
    slug: tool.slug,
    title: tool.title,
    shortTitle: tool.shortTitle,
    description: tool.description,
    categoryLabel: tool.categoryLabel,
    icon: tool.icon,
    color: tool.color,
  }));
}

export function toDirectorySummaries(tools: readonly ToolDefinition[]): DirectoryToolSummary[] {
  return tools.map((tool) => ({
    id: tool.id,
    slug: tool.slug,
    title: tool.title,
    description: tool.description,
    categoryLabel: tool.categoryLabel,
    keywords: tool.keywords,
    icon: tool.icon,
    color: tool.color,
  }));
}
