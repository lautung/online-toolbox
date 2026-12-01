import type { ToolDefinition } from "@/data/types";
import { isLocale, type Locale } from "./locales";
import { pick, sameForAllLocales, type Localized } from "./localized";

/**
 * 一个**工具**在某个**界面语言**下呈现的全部文案（docs/adr/0007）。
 * 这是服务端唯一允许读取目录文案的出口：页面、元数据与站点地图都经由它，
 * 因此目录英文化只需要改动本模块的数据来源，不必触碰任何调用点。
 */
export interface ToolView {
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly categoryLabel: string;
  readonly keywords: readonly string[];
  readonly privacyNote: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
}

function copyFor(tool: ToolDefinition): Localized<ToolView> {
  // 票② 在此接入 expanded-tool-seeds.en.ts；在此之前两种语言共用中文目录文案。
  return sameForAllLocales({
    title: tool.title,
    shortTitle: tool.shortTitle,
    description: tool.description,
    categoryLabel: tool.categoryLabel,
    keywords: tool.keywords,
    privacyNote: tool.privacyNote,
    seoTitle: tool.seoTitle,
    seoDescription: tool.seoDescription,
  });
}

export function toolView(tool: ToolDefinition, locale: Locale): ToolView {
  return pick(copyFor(tool), locale);
}

/**
 * 静态导出的路由段只可能是已知语言：把 `params.locale` 之类的 `string`
 * 收窄成 `Locale`，未知值一律归入默认语言，避免把任意路径段当成语言。
 */
export function resolveLocale(value: string): Locale {
  return isLocale(value) ? value : "zh-CN";
}
