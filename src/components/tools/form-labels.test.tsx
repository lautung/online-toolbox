import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { EXECUTOR_MANIFEST } from "@/data/executor-manifest";
import { CssTools } from "./css-tools";
import { EETools } from "./ee-tools";
import { ElectricianTools } from "./electrician-tools";
import { ElectricalTools } from "./electrical-tools";
import { ExpandedImagePdfTools } from "./expanded-image-pdf-tools";
import { ExpandedMediaChineseTools } from "./expanded-media-chinese-tools";
import { ExpandedTextTools } from "./expanded-text-tools";
import { ExtraAudioTools } from "./extra-audio-tools";
import { ExtraChineseLifeTools } from "./extra-chinese-life-tools";
import { ExtraDeveloperTools } from "./extra-developer-tools";
import { ExtraFinanceTools } from "./extra-finance-tools";
import { ExtraLifeLightTools } from "./extra-life-light-tools";
import { ExtraLocalTools } from "./extra-local-tools";
import { ExtraPdfImageTools } from "./extra-pdf-image-tools";
import { FinanceTools } from "./finance-tools";
import { ImageTools } from "./image-tools";
import { LifeTools } from "./life-tools";
import { PdfTools } from "./pdf-tools";
import { ResourceTools } from "./resource-tools";
import { TextTools } from "./text-tools";

const GROUPS: Record<string, ComponentType<{ toolId: string }>> = {
  text: TextTools,
  image: ImageTools,
  pdf: PdfTools,
  life: LifeTools,
  css: CssTools,
  finance: FinanceTools,
  ee: EETools,
  electrician: ElectricianTools,
  electrical: ElectricalTools,
  "expanded-text": ExpandedTextTools,
  "expanded-image-pdf": ExpandedImagePdfTools,
  "expanded-media-chinese": ExpandedMediaChineseTools,
  resource: ResourceTools,
  "extra-developer": ExtraDeveloperTools,
  "extra-chinese-life": ExtraChineseLifeTools,
  "extra-pdf-image": ExtraPdfImageTools,
  "extra-finance": ExtraFinanceTools,
  "extra-audio": ExtraAudioTools,
  "extra-life-light": ExtraLifeLightTools,
  "extra-local": ExtraLocalTools,
};

const CONTROL = /<(input|select|textarea)\b([^>]*)>/g;
const LABEL_OPEN = /<label\b([^>]*)>/g;
const TAG = /<\/?([a-zA-Z][\w-]*)\b[^>]*>/g;

function attr(tag: string, name: string): string | undefined {
  const match = new RegExp('(?:^|\\s)' + name + '="([^"]*)"').exec(tag);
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

describe("tool workspace form controls", () => {
  it("audits every executor group in the manifest", () => {
    const missing = EXECUTOR_MANIFEST.map((group) => group.id).filter(
      (id) => !GROUPS[id],
    );
    expect(missing).toEqual([]);
  });

  it("gives every select, textarea and text-like input an accessible name", () => {
    const unlabeled: string[] = [];

    for (const group of EXECUTOR_MANIFEST) {
      const Group = GROUPS[group.id];
      if (!Group) continue;
      for (const slug of group.slugs) {
        const html = renderToStaticMarkup(<Group toolId={slug} />);
        const labels = labelTextsById(html);
        for (const control of collectControls(html)) {
          if (!accessibleName(control, labels)) {
            unlabeled.push(`${group.id}/${slug}: ${control.tag.slice(0, 120)}`);
          }
        }
      }
    }

    expect(unlabeled).toEqual([]);
  });

  it("marks every text-entry tool input and textarea as non-autocomplete and non-spellcheck", () => {
    const missing: string[] = [];
    const TEXT_TYPES = new Set(["text", "search", "password", "email", "url"]);

    for (const group of EXECUTOR_MANIFEST) {
      const Group = GROUPS[group.id];
      if (!Group) continue;
      for (const slug of group.slugs) {
        const html = renderToStaticMarkup(<Group toolId={slug} />);
        for (const match of html.matchAll(CONTROL)) {
          const [tag, name] = match;
          if (!/className="tool-(input|textarea)"/.test(tag)) continue;
          const type = attr(tag, "type");
          const textEntry =
            name === "textarea" || !type || TEXT_TYPES.has(type);
          if (!textEntry) continue;
          if (!/\sautoComplete="off"/.test(tag) || !/\sspellCheck="false"/.test(tag)) {
            missing.push(`${group.id}/${slug}: ${name} ${tag.slice(0, 120)}`);
          }
        }
      }
    }

    expect(missing).toEqual([]);
  });
});
