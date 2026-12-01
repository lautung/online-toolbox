import { SiteRoot, siteMetadata, siteViewport } from "@/components/site-root";
import type { Locale } from "@/i18n/locales";
import "../../globals.css";

/**
 * 英文站 root layout（docs/adr/0007）：非默认语言一律带前缀，所有页面挂在
 * `/en/…` 下。与中文布局共用 `SiteRoot`，各自的 `<html lang>` 由语言参数决定。
 */
const locale: Locale = "en";

export const metadata = siteMetadata(locale);
export const viewport = siteViewport;

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteRoot locale={locale}>{children}</SiteRoot>;
}
