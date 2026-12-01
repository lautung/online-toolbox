import { renderDirectorySearch, searchMetadata } from "@/lib/page-views";

const locale = "en" as const;

export const metadata = searchMetadata(locale);

export default function SearchPage() {
  return renderDirectorySearch(locale);
}
