import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { alternatesFor, openGraphLocale } from "@/i18n/metadata";
import type { Locale } from "@/i18n/locales";
import { localeHref } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { resolveSiteUrl } from "@/lib/site-url";
import { themeStorageKey } from "@/lib/theme";

/**
 * 两个 root layout（app/(zh)/layout.tsx 与 app/(en)/en/layout.tsx）共用的站点
 * 外壳（docs/adr/0007）：多 root layout 静态导出下，`<html lang>` 必须跟着
 * 语言走，所以元数据、viewport 与主题初始化脚本只能在一处定义、由两个布局
 * 各自带上自己的语言调用。
 */
const siteUrl = resolveSiteUrl();

export function siteMetadata(locale: Locale): Metadata {
  const t = getMessages(locale).meta;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.defaultTitle, template: t.titleTemplate },
    description: t.defaultDescription,
    alternates: alternatesFor(locale, "/"),
    openGraph: {
      type: "website",
      locale: openGraphLocale(locale),
      siteName: t.siteName,
      title: t.defaultTitle,
      description: t.defaultOpenGraphDescription,
      url: localeHref(locale, "/"),
    },
    robots: { index: true, follow: true },
  };
}

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1266f5",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(t==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;

export function SiteRoot({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" data-theme="light" lang={locale} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} id="theme-init" />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
