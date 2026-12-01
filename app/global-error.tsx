"use client";

import { useSyncExternalStore } from "react";
import { RouteErrorFallback, type RouteErrorProps } from "@/components/route-error-fallback";
import { defaultLocale, splitLocalePath, type Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import "./globals.css";

const subscribeNoop = () => () => {};
const getServerLocale = (): Locale => defaultLocale;
const getClientLocale = (): Locale =>
  typeof window === "undefined" ? defaultLocale : splitLocalePath(window.location.pathname).locale;

/**
 * 站点根级兜底错误页：当根布局本身异常时接管整页文档，必须自带 `<html>` 与 `<body>`。
 * 不依赖路由上下文，返回首页使用原生 `<a>` 保证硬跳转可恢复。
 */
export default function GlobalError({ error, retry, reset }: RouteErrorProps) {
  const locale = useSyncExternalStore(subscribeNoop, getClientLocale, getServerLocale);
  const messages = getMessages(locale).routeError;

  return (
    <html data-scroll-behavior="smooth" data-theme="light" lang={locale} suppressHydrationWarning>
      <body>
        <title>{messages.globalTitle}</title>
        <main className="main-content">
          <RouteErrorFallback
            error={error}
            isGlobal
            locale={locale}
            messages={messages}
            reset={reset}
            retry={retry}
          />
        </main>
      </body>
    </html>
  );
}
