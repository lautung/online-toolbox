import type { Locale } from "./locales";

/**
 * 目录侧的双语内容（GLOSSARY.md：双语目录）。两种语言都必填：漏译在类型层面
 * 报错，而不是在英文页静默回退中文（docs/adr/0007）。
 */
export type Localized<T> = Readonly<Record<Locale, T>>;

export function localized<T>(zhCN: T, en: T): Localized<T> {
  return { "zh-CN": zhCN, en };
}

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/** 把只按单一语言编写的旧数据补成双语结构，英文暂取同值（仅用于迁移起点）。 */
export function sameForAllLocales<T>(value: T): Localized<T> {
  return { "zh-CN": value, en: value };
}
