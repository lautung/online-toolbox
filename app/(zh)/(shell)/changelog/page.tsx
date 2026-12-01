import type { Metadata } from "next";
import { renderChangelog } from "@/lib/page-views";

const locale = "zh-CN" as const;

export const metadata: Metadata = {
  title: "更新日志",
  description: "查看在线工具箱各对外版本的版本号、发布日期及功能演进记录。",
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "更新日志",
    description: "查看在线工具箱各对外版本的版本号、发布日期及功能演进记录。",
    type: "website",
    url: "/changelog",
  },
};

export default function ChangelogPage() {
  return renderChangelog(locale);
}
