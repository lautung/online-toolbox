import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { getMessages } from "@/i18n/messages";
import { DirectoryClient } from "./directory-client";
import { TopbarSearchFallback } from "./topbar-search";

const locale = "zh-CN" as const;
const messages = getMessages(locale);

function firstInput(html: string): string {
  const match = /<input\b[^>]*>/.exec(html);
  if (!match) throw new Error("missing <input>");
  return match[0];
}

function hasAttr(tag: string, name: string, value?: string): boolean {
  const pattern = new RegExp("\\s" + name + '="' + (value ?? '[^"]*') + '"', "i");
  return pattern.test(tag);
}

describe("form control accessibility and input ergonomics", () => {
  it("marks the topbar search as a search field without spellcheck or autocomplete", () => {
    const input = firstInput(
      renderToStaticMarkup(<TopbarSearchFallback locale={locale} messages={messages} />)
    );

    expect(hasAttr(input, "type", "search")).toBe(true);
    expect(hasAttr(input, "autoComplete", "off")).toBe(true);
    expect(hasAttr(input, "spellCheck", "false")).toBe(true);
  });

  it("applies the same input ergonomics to the labelled directory filter", () => {
    const html = renderToStaticMarkup(
      <DirectoryClient
        description="图片工具"
        heading="图片工具"
        locale={locale}
        messages={messages}
        tools={[]}
      />
    );
    const input = firstInput(html);

    expect(hasAttr(input, "type", "search")).toBe(true);
    expect(hasAttr(input, "autoComplete", "off")).toBe(true);
    expect(hasAttr(input, "spellCheck", "false")).toBe(true);
    expect(hasAttr(input, "id", "directory-query")).toBe(true);
    expect(html).toContain('for="directory-query"');
  });

  it("marks presentation icons inside the shell search as decorative", () => {
    const html = renderToStaticMarkup(<TopbarSearchFallback locale={locale} messages={messages} />);
    const svgs = html.match(/<svg\b[^>]*>/g) ?? [];

    expect(svgs.length).toBeGreaterThan(0);
    for (const svg of svgs) expect(hasAttr(svg, "aria-hidden", "true")).toBe(true);
  });
});
