import type { EnToolCopy, EnToolCatalog } from "./types";
import type { ToolSlug } from "../tool-slugs";
import { enCatalogA } from "./batch-a";
import { enCatalogB } from "./batch-b";
import { enCatalogC } from "./batch-c";
import { enCatalogD } from "./batch-d";

/**
 * 英文工具文案的合并点（ticket #95）。四个批次文件只是书写单元，对外只有
 * 这一张表。
 *
 * 每个批次都以 `Record<SlugsIn<…>, EnToolCopy>` 声明：漏译某个 slug 会在
 * 批次文件本身类型报错，`as` 也绕不过去——这就是「缺英文在编译期失败」。
 * 运行期的同一约束由 `en-catalog.test.ts` 再断言一次。
 */
export const enToolCopy = {
  ...enCatalogA,
  ...enCatalogB,
  ...enCatalogC,
  ...enCatalogD,
} satisfies EnToolCatalog;

/**
 * 按 slug 取英文文案。`ToolDefinition.slug` 在数据层是 `string`，但目录里
 * 的 slug 全部来自同一个种子表，因此这里的收窄是安全的；完整性由构造时的
 * 精确 Record 类型与本目录的测试共同保证。
 */
export function enToolCopyFor(slug: string): EnToolCopy {
  return enToolCopy[slug as ToolSlug];
}
