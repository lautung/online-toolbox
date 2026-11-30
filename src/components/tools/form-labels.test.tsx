import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { EXECUTOR_MANIFEST } from "@/data/executor-manifest";
import { TOOL_GROUP_LOADERS } from "../tool-group-loaders";

const CONTROL = /<(input|select|textarea)\b([^>]*)>/g;
const LABEL_OPEN = /<label\b([^>]*)>/g;
const TAG = /<\/?([a-zA-Z][\w-]*)\b[^>]*>/g;

function attr(tag: string, name: string): string | undefined {
  const match = new RegExp("(?:^|\\s)" + name + '="([^"]*)"').exec(tag);
  return match?.[1];
}

interface Control {
  tag: string;
  insideLabel: boolean;
}

// Renders SSR output and resolves implicit (<label> wrapper) and explicit
// (`<label for>`) label associations, matching how browsers name controls.
function collectControls(html: string): Control[] {
  const controls: Control[] = [];
  const openLabels: string[] = [];

  for (const match of html.matchAll(TAG)) {
    const name = match[1].toLowerCase();
    if (match[0].startsWith("</")) {
      if (name === "label") openLabels.pop();
      continue;
    }
    if (name === "input" || name === "select" || name === "textarea") {
      controls.push({ tag: match[0], insideLabel: openLabels.length > 0 });
    }
    if (name === "label" && !/\/>$/.test(match[0])) openLabels.push(name);
  }

  return controls;
}

function labelTextsById(html: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const match of html.matchAll(LABEL_OPEN)) {
    const forId = attr(match[0], "for");
    if (!forId) continue;
    const start = (match.index ?? 0) + match[0].length;
    const end = html.indexOf("</label>", start);
    const inner = html.slice(start, end < 0 ? html.length : end);
    map.set(forId, inner.replace(/<[^>]*>/g, "").trim());
  }
  return map;
}

function accessibleName(control: Control, labels: Map<string, string>): string {
  const ariaLabel = attr(control.tag, "aria-label");
  if (ariaLabel) return ariaLabel;
  const labelledBy = attr(control.tag, "aria-labelledby");
  if (labelledBy) return labelledBy;
  const id = attr(control.tag, "id");
  if (id && labels.get(id)) return labels.get(id) ?? "";
  if (control.insideLabel) return "implicit";
  return "";
}

// 逐组解析真实按需加载清单（TOOL_GROUP_LOADERS）渲染的服务端标记，避免测试里
// 再维护一份与实现平行的分组表而悄悄漂移。
// 266 个工具的 SSR 渲染只做一次并在各用例间复用：每个用例重复渲染会让整套测试
// 逼近 vitest 默认 5s 超时，CI 机器慢一点就会偶发红灯。
let renderedGroups: Promise<
  { id: string; slug: string; html: string }[]
> | null = null;

function renderGroups(): Promise<{ id: string; slug: string; html: string }[]> {
  renderedGroups ??= (async () => {
    const rendered: { id: string; slug: string; html: string }[] = [];
    for (const group of EXECUTOR_MANIFEST) {
      const Group = await TOOL_GROUP_LOADERS[group.id]();
      for (const slug of group.slugs) {
        rendered.push({
          id: group.id,
          slug,
          html: renderToStaticMarkup(<Group toolId={slug} />),
        });
      }
    }
    return rendered;
  })();
  return renderedGroups;
}

describe("tool workspace form controls", () => {
  it("renders every slug registered by the executor manifest loaders", async () => {
    const rendered = await renderGroups();
    expect(new Set(rendered.map((entry) => entry.slug))).toEqual(
      new Set(EXECUTOR_MANIFEST.flatMap((group) => group.slugs))
    );
  }, 30_000);

  it("gives every select, textarea and text-like input an accessible name", async () => {
    const unlabeled: string[] = [];

    for (const { id, slug, html } of await renderGroups()) {
      const labels = labelTextsById(html);
      for (const control of collectControls(html)) {
        if (!accessibleName(control, labels)) {
          unlabeled.push(`${id}/${slug}: ${control.tag.slice(0, 120)}`);
        }
      }
    }

    expect(unlabeled).toEqual([]);
  });

  it("marks every text-entry tool input and textarea as non-autocomplete and non-spellcheck", async () => {
    const missing: string[] = [];
    const TEXT_TYPES = new Set(["text", "search", "password", "email", "url"]);

    for (const { id, slug, html } of await renderGroups()) {
      for (const match of html.matchAll(CONTROL)) {
        const [tag, name] = match;
        if (!/className="tool-(input|textarea)"/.test(tag)) continue;
        const type = attr(tag, "type");
        const textEntry = name === "textarea" || !type || TEXT_TYPES.has(type);
        if (!textEntry) continue;
        if (
          !/\sautoComplete="off"/.test(tag) ||
          !/\sspellCheck="false"/.test(tag)
        ) {
          missing.push(`${id}/${slug}: ${name} ${tag.slice(0, 120)}`);
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it("marks tool-level query filters as search fields", async () => {
    // 这些输入只用于过滤本地列表（镜像/端口/棋谱/诗词/HTTP 参考），按搜索框
    // 语义声明 type="search"；纯代码或数值输入不在此列。
    const SEARCH_INPUT_IDS = [
      "resource-search",
      "port-search",
      "chess-query",
      "poetry-query",
      "expanded-http-query",
      "extra-emoji-search",
      "ascii-query",
      "purine-search",
      "garbage-query",
    ];
    const found = new Map<string, string>();

    for (const { html } of await renderGroups()) {
      for (const match of html.matchAll(CONTROL)) {
        const id = attr(match[0], "id");
        if (id && SEARCH_INPUT_IDS.includes(id)) found.set(id, match[0]);
      }
    }

    expect([...found.keys()].sort()).toEqual([...SEARCH_INPUT_IDS].sort());
    for (const [id, tag] of found) expect(attr(tag, "type"), id).toBe("search");
  });
});
