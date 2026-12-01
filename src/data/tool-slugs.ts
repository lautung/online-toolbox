import { expandedToolSeeds } from "./expanded-tool-seeds";

/**
 * 目录里全部工具 slug 的联合类型。`expandedToolSeeds` 是 `as const` 的，
 * 因此这里能在编译期把「英文文案表缺了某个 slug」变成类型错误——这是
 * ticket #95「缺英文在编译期失败」的实现点。
 */
type Seed = (typeof expandedToolSeeds)[number];

export type ToolSlug = Seed["slug"];

/** 某个分类（或分类联合）下的全部工具 slug；用于按分类给英文文案表定型。 */
export type SlugsIn<C extends Seed["categoryId"]> = Extract<Seed, { categoryId: C }>["slug"];

/** 运行期同名的 slug 列表，供测试与自检比对。 */
export const toolSlugs: readonly ToolSlug[] = expandedToolSeeds.map((seed) => seed.slug);
