import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";

// 404 纳入全站共享外壳（issue #34 决策 1）：组内 not-found 同时覆盖未匹配
// 路由与分类/工具页 notFound()，自身渲染 AppShell 提供顶栏与侧边栏。
// 双语拆分后（docs/adr/0007）它与同组 layout 一样固定为中文；未匹配路径
// 由 app/global-not-found.tsx 接住。
const locale = "zh-CN" as const;

export default function NotFound() {
  const messages = getMessages(locale);
  return (
    <AppShell messages={messages} shell={shellDataFor(locale)}>
      <section className="empty-state-large not-found-state">
        <strong>{messages.notFound.title}</strong>
        <span>{messages.notFound.body}</span>
        <Link className="primary-button" href="/">
          {messages.notFound.back}
        </Link>
      </section>
    </AppShell>
  );
}
