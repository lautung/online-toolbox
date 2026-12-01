import type { ToolDefinition } from "@/data/types";
import { enToolCopyFor } from "@/data/en-catalog";
import { enCategoryCopy } from "@/data/categories.en";
import { isLocale, type Locale } from "./locales";
import { localized, pick, type Localized } from "./localized";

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

/**
 * 英文文案来自 `src/data/en-catalog`（ticket #95）。中文介绍性字段原样保留，
 * 英文的介绍性字段（隐私说明、SEO 标题与描述）由英文名称与简介按模板派生，
 * 避免 266 条记录各写三遍重复句子。
 */
const enPrivacyNote =
  "This tool processes your input and files entirely in the current browser and never uploads them to a server.";

function copyFor(tool: ToolDefinition): Localized<ToolView> {
  const en = enToolCopyFor(tool.slug);
  return localized(
    {
      title: tool.title,
      shortTitle: tool.shortTitle,
      description: tool.description,
      categoryLabel: tool.categoryLabel,
      keywords: tool.keywords,
      privacyNote: tool.privacyNote,
      seoTitle: tool.seoTitle,
      seoDescription: tool.seoDescription,
    },
    {
      title: en.title,
      shortTitle: en.title,
      description: en.description,
      categoryLabel: enCategoryCopy[tool.category].label,
      keywords: en.keywords,
      privacyNote: enPrivacyNote,
      seoTitle: `${en.title} - Online Toolbox (runs in your browser)`,
      seoDescription: `${en.description}. Your input is processed only in the current browser, with no login required.`,
    }
  );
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
