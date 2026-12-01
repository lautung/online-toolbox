"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  hasChangelog,
  localeHref,
  otherLocale,
  splitLocalePath,
  type Locale,
} from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import { writeLocalePreference } from "@/lib/locale-preference";

/**
 * 界面语言切换器（docs/adr/0007、Q17）：顶栏里的一枚普通链接，因此无需 JS
 * 也能用、也能被爬取。切换后保留当前页面；查询串由浏览器保持（同源导航不丢）。
 *
 * 两种语言的页面集合不完全相同（英文站没有 /changelog），所以对等页缺失时
 * 回退到目标语言首页，而不是渲染一个死链接。
 */
export function LanguageSwitcher({ locale, messages }: { locale: Locale; messages: Messages }) {
  const pathname = usePathname();
  // 站点路径可能已被外壳裁成无前缀形式，这里再兜一次，保证幂等。
  const { path: sitePath } = splitLocalePath(pathname);
  const target = otherLocale(locale);
  // 页面集合不完全镜像（docs/adr/0007）：从只有中文的 /changelog 切到目标语言
  // 时，目标语言没有对等页，回首页而不是给出死链接。
  const hasCounterpart = sitePath !== "/changelog" || hasChangelog(target);
  const href = localeHref(target, hasCounterpart ? sitePath : "/");
  const label = target === "en" ? messages.shell.switchToEnglish : messages.shell.switchToChinese;

  // 记下偏好，供首页提示条判断（docs/adr/0007、Q7）。写入发生在点击事件里，
  // 符合仓库「存储更新放在事件处理器中」的约定。
  return (
    <Link
      aria-label={`${messages.shell.languageSwitcherLabel}: ${label}`}
      className="top-action language-switch"
      href={href}
      hrefLang={target}
      lang={target}
      onClick={() => {
        try {
          writeLocalePreference(window.localStorage, target);
        } catch {
          // 隐私模式：偏好写不进去不影响切换本身。
        }
      }}
    >
      <span>{label}</span>
    </Link>
  );
}
