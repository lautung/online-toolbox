"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "@phosphor-icons/react";
import { localeHref, otherLocale, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import {
  isLocaleHintDismissed,
  markLocaleHintDismissed,
  readLocalePreference,
  shouldPromptLocaleSwitch,
} from "@/lib/locale-preference";

/**
 * 首页语言提示条（docs/adr/0007、Q7）：仅在「访客记下的偏好语言与当前页面
 * 语言不一致」时出现，且只在首页，不自动跳转。关闭只影响本次会话的显示，
 * 不改写偏好——偏好由切换器在真正切换时写入。
 */
export function LocaleHint({ locale, messages }: { locale: Locale; messages: Messages }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let storage: Pick<Storage, "getItem" | "setItem"> | null = null;
    try {
      storage = window.localStorage;
    } catch {
      storage = null;
    }
    // 关闭状态是「本次浏览」级别（规格 #93 用户故事 24），因此读会话级存储：
    // 访客关掉之后在站内跳转再回首页，不应该被重新打扰。
    let dismissedStorage: Pick<Storage, "getItem" | "setItem"> | null = null;
    try {
      dismissedStorage = window.sessionStorage;
    } catch {
      dismissedStorage = null;
    }
    const preference = readLocalePreference(storage);
    const timer = window.setTimeout(
      () =>
        setVisible(
          shouldPromptLocaleSwitch(preference, locale) && !isLocaleHintDismissed(dismissedStorage)
        ),
      0
    );
    return () => window.clearTimeout(timer);
  }, [locale]);

  if (!visible) return null;

  const target = otherLocale(locale);
  const label = target === "en" ? messages.banner.viewInEnglish : messages.banner.viewInChinese;

  return (
    <div aria-label={messages.banner.regionLabel} className="locale-hint" role="region">
      <Link className="locale-hint-action" href={localeHref(target, "/")} hrefLang={target}>
        {label}
      </Link>
      <button
        aria-label={messages.banner.dismiss}
        className="locale-hint-dismiss"
        onClick={() => {
          setVisible(false);
          try {
            markLocaleHintDismissed(window.sessionStorage);
          } catch {
            // 会话存储不可用：下次回首页可能再出现一次，不影响浏览。
          }
        }}
        type="button"
      >
        <X aria-hidden="true" size={14} />
      </button>
    </div>
  );
}
