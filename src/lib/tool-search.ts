import type { DirectoryToolSummary } from "./tool-summary";

type Searchable = Pick<
  DirectoryToolSummary,
  "title" | "description" | "categoryLabel" | "keywords"
>;

// 零目录依赖的纯搜索过滤模块：同时服务服务端 ToolRegistry 与客户端
// DirectoryClient，避免分类页客户端引入完整的工具目录。
//
// 大小写折叠用中立的 locale：这里处理的是「已按当前界面语言解析好的字符串」，
// 不是中文专属逻辑。把 `zh-CN` 写死会让土耳其语等 locale 的 `i/İ` 折叠规则
// 落到英文文案上，不必要地把搜索行为绑到一种语言。
export function filterTools<T extends Searchable>(
  tools: readonly T[],
  query: string
): readonly T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return tools;
  return tools.filter((tool) =>
    [tool.title, tool.description, tool.categoryLabel, ...tool.keywords]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  );
}
