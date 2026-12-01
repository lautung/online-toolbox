import { SiteRoot, siteMetadata, siteViewport } from "@/components/site-root";
import type { Locale } from "@/i18n/locales";
import "../globals.css";

/**
 * 中文站 root layout（docs/adr/0007）：默认语言**不带前缀**，因此既有索引
 * 地址与既有 E2E 选择器都不变。语言在此固定为 `zh-CN`，不读取任何请求信息
 * ——静态导出没有请求上下文。
 */
const locale: Locale = "zh-CN";

export const metadata = siteMetadata(locale);
export const viewport = siteViewport;

export default function ZhRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteRoot locale={locale}>{children}</SiteRoot>;
}
