import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";

/**
 * 英文站的站点级 404（docs/adr/0007）。
 *
 * 双语拆分后没有单一 root layout，Next 用 `app/global-not-found.tsx` 生成全局
 * `out/404.html`——那份是中文外壳，因为未匹配 URL 的访客多半是中文访客。
 * 但 `/en/*` 下的未匹配路径不该被中文 404 接住：Cloudflare Pages 支持目录级
 * 404，`out/en/404.html` 会接手 `/en/*` 的全部未匹配路径。静态导出把这个
 * 真实路由写成 `out/en/404.html`，于是英文 404 无需任何后置脚本，也无需
 * 依赖 Next 无法用路由分组表达的分组级回退。
 *
 * 页面本身与组内 `not-found.tsx` 同构，只固定英文文案，保证两种入口看到
 * 同一个英文 404。
 */
const locale = "en" as const;

export const metadata = {
  title: "404 · Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound404Page() {
  const messages = getMessages(locale);
  return (
    <AppShell messages={messages} shell={shellDataFor(locale)}>
      <section className="empty-state-large not-found-state">
        <strong>{messages.notFound.title}</strong>
        <span>{messages.notFound.body}</span>
        <Link className="primary-button" href="/en">
          {messages.notFound.back}
        </Link>
      </section>
    </AppShell>
  );
}
