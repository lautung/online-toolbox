// 界面语言偏好（docs/adr/0007、Q7）：只记「访客上次选的界面语言」，用于在
// 首页给出一次可关闭的切换提示，**不**做自动跳转——静态导出没有请求上下文，
// 客户端软跳会让首屏闪烁并伤既有索引。
//
// 与 visitor-state / theme 一样是设备本地状态：不参与任何服务端数据，
// 键名与语言都无关，切语言不会丢失。
import { isLocale, type Locale } from "@/i18n/locales";

export const localePreferenceStorageKey = "toolbox:locale-preference";

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

export function parseLocalePreference(raw: string | null): Locale | null {
  return raw && isLocale(raw) ? raw : null;
}

export function readLocalePreference(storage: StorageLike | null): Locale | null {
  if (!storage) return null;
  try {
    return parseLocalePreference(storage.getItem(localePreferenceStorageKey));
  } catch {
    return null;
  }
}

export function writeLocalePreference(storage: StorageLike | null, locale: Locale): void {
  if (!storage) return;
  try {
    storage.setItem(localePreferenceStorageKey, locale);
  } catch {
    // 隐私模式或配额已满：偏好丢失不影响浏览，静默降级。
  }
}

/** 偏好与当前页面语言不一致时才提示切换；未记录过偏好则不打扰。 */
export function shouldPromptLocaleSwitch(preference: Locale | null, current: Locale): boolean {
  return preference !== null && preference !== current;
}
