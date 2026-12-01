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
 * 按 slug 取英文文案。`ToolDefinition.slug` 在数据层是 `string`，所以这里不
 * 假装类型系统已经证明它命中——而是真的查一次，缺失就抛错。目录完整性由
 * 批次 Record 类型在编译期保证，这一层兜住「slug 不是目录 slug」的运行时
 * 路径（例如构造出来的假工具），让英文页宁可构建失败，也不静默回落中文。
 * 只在服务端调用，抛错不会到达浏览器。
 */
export function enToolCopyFor(slug: string): EnToolCopy {
  const copy = enToolCopy[slug as ToolSlug];
  if (!copy) throw new Error(`英文目录缺少工具文案: ${slug}`);
  return copy;
}
