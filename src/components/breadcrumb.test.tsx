import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/category/image",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { getMessages } from "@/i18n/messages";
import { toolRegistry } from "@/lib/tool-registry";
import { toDirectorySummaries } from "@/lib/tool-summary";
import { DirectoryClient } from "./directory-client";
import { ToolPage } from "./tool-page";

describe("breadcrumb navigation semantics", () => {
  it("renders the directory breadcrumb inside a labelled nav", () => {
    const html = renderToStaticMarkup(
      <DirectoryClient
        description="图片工具"
        heading="图片工具"
        locale="zh-CN"
        messages={getMessages("zh-CN")}
        tools={toDirectorySummaries(toolRegistry.all(), "zh-CN")}
      />
    );

    const nav = /<nav\b[^>]*>/.exec(html)?.[0];
    expect(nav).toBeDefined();
    expect(nav).toContain('aria-label="面包屑"');
    expect(nav).toContain('class="directory-breadcrumb"');
    expect(html).not.toContain('<div class="directory-breadcrumb">');
  });

  it("renders the tool breadcrumb inside a labelled nav", () => {
    const tool = toolRegistry.all().find((entry) => entry.slug === "base64");
    if (!tool) throw new Error("base64 tool missing");

    const html = renderToStaticMarkup(
      <ToolPage locale="zh-CN" messages={getMessages("zh-CN")} relatedTools={[]} tool={tool} />
    );

    const nav = /<nav\b[^>]*>/.exec(html)?.[0];
    expect(nav).toBeDefined();
    expect(nav).toContain('aria-label="面包屑"');
    expect(nav).toContain('class="tool-breadcrumb"');
    expect(html).not.toContain('<div class="tool-breadcrumb">');
  });
});
