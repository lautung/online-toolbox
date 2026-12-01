import type { CategoryDefinition } from "@/data/categories";
import type { Locale } from "./locales";
import { pick, sameForAllLocales, type Localized } from "./localized";

/**
 * **分类**的双语呈现（GLOSSARY.md：双语目录）。与 `tool-view.ts` 对称：
 * 页面、元数据与站点地图都经由本出口取分类文案，票② 只需替换数据来源。
 */
export interface CategoryView {
  readonly label: string;
  readonly description: string;
}

function copyFor(category: CategoryDefinition): Localized<CategoryView> {
  return sameForAllLocales({
    label: category.label,
    description: category.description,
  });
}

export function categoryView(category: CategoryDefinition, locale: Locale): CategoryView {
  return pick(copyFor(category), locale);
}
