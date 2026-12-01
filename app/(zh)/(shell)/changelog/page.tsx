import type { Metadata } from "next";
import { changelogMetadata, renderChangelog } from "@/lib/page-views";

const locale = "zh-CN" as const;

export const metadata: Metadata = changelogMetadata(locale);

export default function ChangelogPage() {
  return renderChangelog(locale);
}
