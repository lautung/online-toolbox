import type { EnCategoryCopy, EnToolCopy } from "./types";

/**
 * 英文文案的机器自检（ticket #95 的「质量基线由机器守住」）：长度上限、
 * 非空、关键词只含英文、无中文字符残留。返回错误列表，空数组表示通过。
 *
 * 只做「能否对外发布」的硬约束，不评判语气——风格规范见
 * `docs/i18n/english-catalog-style.md`。
 */
const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;

export const EN_LIMITS = {
  title: 50,
  description: 160,
  keyword: 30,
  keywords: 8,
  categoryLabel: 40,
  categoryDescription: 160,
} as const;

function checkText(field: string, value: string, max: number, errors: string[]): void {
  const trimmed = value.trim();
  if (!trimmed) {
    errors.push(`${field} 为空`);
    return;
  }
  if (trimmed.length > max) errors.push(`${field} 超过 ${max} 字符（${trimmed.length}）`);
  if (CJK.test(trimmed)) errors.push(`${field} 含中文字符：${trimmed}`);
}

/** 校验单个工具的英文文案；`slug` 只用于错误信息。 */
export function checkEnToolCopy(slug: string, copy: EnToolCopy): string[] {
  const errors: string[] = [];
  checkText(`工具 ${slug} 的英文名称`, copy.title, EN_LIMITS.title, errors);
  checkText(`工具 ${slug} 的英文简介`, copy.description, EN_LIMITS.description, errors);
  if (copy.keywords.length === 0) errors.push(`工具 ${slug} 缺少英文关键词`);
  if (copy.keywords.length > EN_LIMITS.keywords) {
    errors.push(`工具 ${slug} 的英文关键词超过 ${EN_LIMITS.keywords} 个`);
  }
  for (const keyword of copy.keywords) {
    checkText(`工具 ${slug} 的英文关键词`, keyword, EN_LIMITS.keyword, errors);
  }
  return errors;
}

/** 校验单个分类的英文文案。 */
export function checkEnCategoryCopy(id: string, copy: EnCategoryCopy): string[] {
  const errors: string[] = [];
  checkText(`分类 ${id} 的英文名称`, copy.label, EN_LIMITS.categoryLabel, errors);
  checkText(`分类 ${id} 的英文简介`, copy.description, EN_LIMITS.categoryDescription, errors);
  return errors;
}

/** 是否含中文字符；供测试断言英文页面无中文残留。 */
export function containsCjk(value: string): boolean {
  return CJK.test(value);
}
