import type { CategoryDefinition } from "@/data/categories";
import { enCategoryCopy } from "@/data/categories.en";
import type { Locale } from "./locales";
import { localized, pick, type Localized } from "./localized";

/**
 * **分类**的双语呈现（GLOSSARY.md：双语目录）。与 `tool-view.ts` 对称：
 * 页面、元数据与站点地图都经由本出口取分类文案，英文来自由分类 id 索引的
 * `src/data/categories.en.ts`。
 */
export interface CategoryView {
  readonly label: string;
  readonly description: string;
}

function copyFor(category: CategoryDefinition): Localized<CategoryView> {
  const en = enCategoryCopy[category.id];
  return localized(
    { label: category.label, description: category.description },
    { label: en.label, description: en.description }
  );
}

export function categoryView(category: CategoryDefinition, locale: Locale): CategoryView {
  return pick(copyFor(category), locale);
}
