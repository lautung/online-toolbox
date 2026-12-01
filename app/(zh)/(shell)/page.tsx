import { homeMetadata, renderHome } from "@/lib/page-views";

const locale = "zh-CN" as const;

export const metadata = homeMetadata(locale);

export default function HomePage() {
  return renderHome(locale);
}
