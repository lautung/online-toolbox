import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { getMessages } from "@/i18n/messages";
import { toHomeSummaries } from "@/lib/tool-summary";
import { toolRegistry } from "@/lib/tool-registry";
import { HomeClient } from "./home-client";

function renderHome() {
  return renderToStaticMarkup(
    <HomeClient
      locale="zh-CN"
      messages={getMessages("zh-CN")}
      tools={toHomeSummaries(toolRegistry.all(), "zh-CN")}
    />
  );
}

describe("HomeClient accessibility baseline", () => {
  it("exposes a visually hidden h1 and keeps the favorites heading as h2", () => {
    const html = renderHome();
    const h1 = /<h1\b[^>]*>([^<]*)<\/h1>/.exec(html);
    expect(h1).not.toBeNull();
    expect(h1?.[0]).toContain('class="visually-hidden"');
    expect(h1?.[1].trim()).not.toBe("");
    expect(html).toContain('<h2 id="favorites-heading">收藏</h2>');
  });

  it("renders the add-favorite hint as a real button instead of a pseudo link", () => {
    const html = renderHome();
    const addFavorite = /<button\b[^>]*class="tool-card add-favorite"[^>]*>/.exec(html)?.[0];
    expect(addFavorite).toBeDefined();
    expect(addFavorite).toContain('type="button"');
    expect(html).not.toContain('class="tool-card add-favorite" href=');
  });
});
