"use client";

import { useSyncExternalStore } from "react";
import type { RouteErrorProps } from "@/components/route-error-fallback";
import { defaultLocale, localeHref, splitLocalePath, type Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { errorMessage } from "@/lib/format";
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
  const t = getMessages(locale).routeError;
  const detail = errorMessage(error, "");

  return (
    <html data-scroll-behavior="smooth" data-theme="light" lang={locale} suppressHydrationWarning>
      <body>
        <title>{t.globalTitle}</title>
        <main className="main-content">
          <section className="empty-state-large not-found-state route-error-state" role="alert">
            <strong>{t.globalTitle}</strong>
            <span>{t.globalBody}</span>
            {detail && <p className="tool-error">{detail}</p>}
            <div className="tool-actions route-error-actions">
              <button className="primary-button" onClick={() => (retry ?? reset)?.()} type="button">
                {t.retry}
              </button>
              <button
                className="secondary-button"
                onClick={() => window.location.reload()}
                type="button"
              >
                {t.reloadPage}
              </button>
              <a className="secondary-button" href={localeHref(locale, "/")}>
                {t.backHome}
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
