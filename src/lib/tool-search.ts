import type { DirectoryToolSummary } from "./tool-summary";

type Searchable = Pick<
  DirectoryToolSummary,
  "title" | "description" | "categoryLabel" | "keywords"
>;

// 零目录依赖的纯搜索过滤模块：同时服务服务端 ToolRegistry 与客户端
// DirectoryClient，避免分类页客户端引入完整的 242 项工具目录。
export function filterTools<T extends Searchable>(
  tools: readonly T[],
  query: string
): readonly T[] {
  const normalized = query.trim().toLocaleLowerCase("zh-CN");
  if (!normalized) return tools;
  return tools.filter((tool) =>
    [tool.title, tool.description, tool.categoryLabel, ...tool.keywords]
      .join(" ")
      .toLocaleLowerCase("zh-CN")
      .includes(normalized)
  );
}
