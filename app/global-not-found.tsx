import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";
import "./globals.css";

/**
 * 未匹配路径的 404（docs/adr/0007、Next `experimental.globalNotFound`）：
 * 双语拆分后没有任何单一 root layout，普通 `not-found.tsx` 无法组合出全站
 * 一致的外壳，因此这里独立渲染中文外壳并自带头部声明。
 *
 * 静态导出把它写成 `out/404.html`，Cloudflare Pages 用它兜未匹配的 URL；
 * 真实用户此时多半是中文访客，所以默认给中文外壳，页脚同时提供英文入口。
 */
export const metadata = {
  title: "404 · 页面不存在 | 工具箱",
  robots: { index: false, follow: true },
};

const locale = "zh-CN" as const;

export default function GlobalNotFound() {
  const messages = getMessages(locale);
  return (
    <html data-scroll-behavior="smooth" data-theme="light" lang={locale}>
      <body>
        {/* global-not-found 绕过所有 layout，所以主题上下文也要在这里自带。 */}
        <ThemeProvider>
          <AppShell messages={messages} shell={shellDataFor(locale)}>
            <section className="empty-state-large not-found-state">
              <strong>{messages.notFound.title}</strong>
              <span>{messages.notFound.body}</span>
              <Link className="primary-button" href="/">
                {messages.notFound.back}
              </Link>
            </section>
          </AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
