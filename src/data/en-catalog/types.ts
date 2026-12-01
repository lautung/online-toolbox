/**
 * 英文目录文案（彩票② / ticket #95，docs/adr/0007）。
 *
 * 中文目录仍是 `expanded-tool-seeds.ts`（本票不改写）；英文文案按 slug 与分类 id
 * 独立成表，由 `src/data/tools.ts` 在组装 `ToolDefinition` 时与中文合并。两张表
 * 都必填：漏译在编译期（`Record<ToolSlug, …>`）与测试期（`en-catalog.test.ts`
 * 的完整性断言）都会失败，不会在英文页静默回退中文。
 */

/** 单个工具的英文文案：名称、简介、英文关键词（只含英文词）。 */
export interface EnToolCopy {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

/** 单个分类的英文文案。 */
export interface EnCategoryCopy {
  readonly label: string;
  readonly description: string;
}

/** 按 slug 索引的英文工具文案；分文件维护，最终由 `index.ts` 合并。 */
export type EnToolCatalog = Readonly<Record<string, EnToolCopy>>;

/** 按分类 id 索引的英文分类文案。 */
export type EnCategoryCatalog = Readonly<Record<string, EnCategoryCopy>>;
