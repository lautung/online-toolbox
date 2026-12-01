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

/**
 * 「已关闭首页语言提示」标记（规格 #93 用户故事 24）。关闭只应压住**本次浏览**，
 * 不该改写语言偏好、也不该永久屏蔽提示——所以它放在会话级存储（sessionStorage）
 * 而不是偏好本身，也不是组件 state：组件 state 在下一次导航后就没了，访客每次
 * 回首页都会被重新打扰。
 */
export const localeHintDismissedStorageKey = "toolbox:locale-hint-dismissed";

/** 只读一次，任何非空值都算「已关闭」。 */
export function isLocaleHintDismissed(storage: StorageLike | null): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(localeHintDismissedStorageKey) !== null;
  } catch {
    return false;
  }
}

/** 存储不可用时静默降级：提示条会再出现，但浏览与切换不受影响。 */
export function markLocaleHintDismissed(storage: StorageLike | null): void {
  if (!storage) return;
  try {
    storage.setItem(localeHintDismissedStorageKey, "1");
  } catch {
    // 隐私模式或配额已满：关闭状态丢失只意味着提示条可能再出现一次。
  }
}
