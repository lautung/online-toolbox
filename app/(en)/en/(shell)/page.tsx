import { homeMetadata, renderHome } from "@/lib/page-views";

const locale = "en" as const;

export const metadata = homeMetadata(locale);

export default function HomePage() {
  return renderHome(locale);
}
