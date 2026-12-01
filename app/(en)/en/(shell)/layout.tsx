import { AppShell } from "@/components/app-shell";
import { getMessages } from "@/i18n/messages";
import { shellDataFor } from "@/lib/shell-data";

// 英文站的共享外壳（docs/adr/0007）：与中文站同一组件，语言与文案由
// 该语言的外壳数据和消息字典注入。
const locale = "en" as const;

export default function EnShellLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <AppShell messages={getMessages(locale)} shell={shellDataFor(locale)}>
      {children}
    </AppShell>
  );
}
