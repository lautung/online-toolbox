"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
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
 * 也能用、也能被爬取。切换后保留当前页面**与其查询串**。
 *
 * 查询串必须显式带上：`href` 是服务端渲染的静态字符串，浏览器不会把它和
 * 当前地址的 `?q=…` 合并。搜索页尤其需要——规格要求英文站搜索后的查询串
 * 在切换语言后仍然保留与回显。
 *
 * 两种语言的页面集合不完全相同（英文站没有 /changelog），所以对等页缺失时
 * 回退到目标语言首页，而不是渲染一个死链接（此时也丢弃查询串：首页不认它）。
 */
export function LanguageSwitcher({ locale, messages }: { locale: Locale; messages: Messages }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const target = otherLocale(locale);
  const href = localeSwitchHref(locale, pathname, searchParams.toString());
  return (
    <LanguageSwitcherLink
      href={href}
      label={switchLabel(target, messages)}
      messages={messages}
      target={target}
    />
  );
}

/**
 * 首帧 / 无 JS 的回退（Suspense 边界内 `useSearchParams` 还未就绪时渲染）。
 *
 * 用 `usePathname`（不需要 Suspense）保住当前页面，只是拿不到查询串——因此
 * 保持原有链接形态，不在无 JS 场景退化成「一律回首页」。
 */
export function LanguageSwitcherFallback({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  return (
    <LanguageSwitcherLink
      href={localeSwitchHref(locale, pathname, "")}
      label={switchLabel(target, messages)}
      messages={messages}
      target={target}
      writePreference={false}
    />
  );
}

/**
 * 目标语言地址的**唯一**计算点：切换器与回退都走这里，避免两处各写一套前缀与
 * 查询串逻辑后悄悄分叉。
 *
 * - `pathname` 可以带语言前缀（`usePathname` 的返回值就是这样），这里统一还原。
 * - 对等页不存在时（只有中文的 `/changelog`）回首页，且不携带查询串：首页不认它。
 */
export function localeSwitchHref(locale: Locale, pathname: string, search: string): string {
  const { path: sitePath } = splitLocalePath(pathname);
  const target = otherLocale(locale);
  const hasCounterpart = sitePath !== "/changelog" || hasChangelog(target);
  if (!hasCounterpart) return localeHref(target, "/");
  const base = localeHref(target, sitePath);
  const query = search.replace(/^\?/, "");
  return query ? `${base}?${query}` : base;
}

function switchLabel(target: Locale, messages: Messages): string {
  return target === "en" ? messages.shell.switchToEnglish : messages.shell.switchToChinese;
}

function LanguageSwitcherLink({
  href,
  label,
  messages,
  target,
  writePreference = true,
}: {
  href: string;
  label: string;
  messages: Messages;
  target: Locale;
  writePreference?: boolean;
}) {
  return (
    <Link
      aria-label={`${messages.shell.languageSwitcherLabel}: ${label}`}
      className="top-action language-switch"
      href={href}
      hrefLang={target}
      lang={target}
      onClick={() => {
        if (!writePreference) return;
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
