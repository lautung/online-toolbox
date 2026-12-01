import { describe, expect, it } from "vitest";
import { getMessages } from "@/i18n/messages";
import { homeMetadata, searchMetadata } from "@/lib/page-views";

// 中文站逐字不变（ticket #94 / spec #93 用户故事 15）：双语拆分不得改动既有
// 索引页面的标题与描述。这些字段的价值就在于搜索引擎与分享卡片里已经缓存
// 的旧文本，改动它们是静默的 SEO 回归，因此用 master 上的原文把它钉死。
describe("Chinese site copy is unchanged by the bilingual split", () => {
  it("keeps the home page title and description exactly as before", () => {
    const metadata = homeMetadata("zh-CN");
    expect(metadata.title).toBe("在线工具箱");
    expect(metadata.description).toBe(
      "快速启动 JSON、图片、PDF、开发和生活计算工具，浏览器本地处理。"
    );
  });

  it("keeps the home page Open Graph description exactly as before", () => {
    expect(getMessages("zh-CN").meta.defaultOpenGraphDescription).toBe(
      "文本、图片、开发、PDF 和生活计算工具，浏览器本地处理。"
    );
  });

  it("keeps the search page title and description exactly as before", () => {
    const metadata = searchMetadata("zh-CN");
    expect(metadata.title).toBe("搜索工具");
    expect(metadata.description).toBe("搜索工具名称、分类和关键词，快速找到适合当前任务的工具。");
  });

  it("keeps the search page's visible intro line exactly as before", () => {
    expect(getMessages("zh-CN").directory.searchIntro).toBe(
      "按名称、简介、分类和关键词搜索 {count} 个本地工具。"
    );
  });

  it("never ends a Chinese description with an ASCII full stop", () => {
    const metadata = searchMetadata("zh-CN");
    expect(String(metadata.description).endsWith("。")).toBe(true);
  });

  it("gives the English site its own copy rather than reusing Chinese", () => {
    const en = getMessages("en");
    expect(en.meta.defaultDescription).not.toBe(getMessages("zh-CN").meta.defaultDescription);
    expect(en.directory.searchMetaDescription).not.toBe(
      getMessages("zh-CN").directory.searchMetaDescription
    );
  });
});
