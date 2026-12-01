import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";

// 英文站的组内 404（docs/adr/0007）：未知的 /en/tools/* 等路径落到这里，
// 与中文站同构，只是语言与文案不同。
const locale = "en" as const;

export default function NotFound() {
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
