// 工具组按需加载清单（issue #79）：每个活跃工具组仅在访客打开其工具时才下载。
// 本模块顶层只保留 import() thunk 与类型，不引入任何工具组件或浏览器 API，
// 让工作区调度 chunk 保持精简；清单与 EXECUTOR_MANIFEST 的一一对应由
// tool-group-loaders.test.ts 守住。
import type { ComponentType } from "react";
import type { ActiveToolExecutorId } from "@/data/types";

export type ToolGroupComponent = ComponentType<{ toolId: string }>;

export type ToolGroupLoader = () => Promise<ToolGroupComponent>;

export const TOOL_GROUP_LOADERS: Record<ActiveToolExecutorId, ToolGroupLoader> = {
  text: () => import("./tools/text-tools").then((mod) => mod.TextTools),
  image: () => import("./tools/image-tools").then((mod) => mod.ImageTools),
  pdf: () => import("./tools/pdf-tools").then((mod) => mod.PdfTools),
  life: () => import("./tools/life-tools").then((mod) => mod.LifeTools),
  css: () => import("./tools/css-tools").then((mod) => mod.CssTools),
  finance: () => import("./tools/finance-tools").then((mod) => mod.FinanceTools),
  ee: () => import("./tools/ee-tools").then((mod) => mod.EETools),
  electrician: () => import("./tools/electrician-tools").then((mod) => mod.ElectricianTools),
  electrical: () => import("./tools/electrical-tools").then((mod) => mod.ElectricalTools),
  "expanded-text": () => import("./tools/expanded-text-tools").then((mod) => mod.ExpandedTextTools),
  "expanded-image-pdf": () =>
    import("./tools/expanded-image-pdf-tools").then((mod) => mod.ExpandedImagePdfTools),
  "expanded-media-chinese": () =>
    import("./tools/expanded-media-chinese-tools").then((mod) => mod.ExpandedMediaChineseTools),
  resource: () => import("./tools/resource-tools").then((mod) => mod.ResourceTools),
  "extra-developer": () =>
    import("./tools/extra-developer-tools").then((mod) => mod.ExtraDeveloperTools),
  "extra-chinese-life": () =>
    import("./tools/extra-chinese-life-tools").then((mod) => mod.ExtraChineseLifeTools),
  "extra-pdf-image": () =>
    import("./tools/extra-pdf-image-tools").then((mod) => mod.ExtraPdfImageTools),
  "extra-finance": () => import("./tools/extra-finance-tools").then((mod) => mod.ExtraFinanceTools),
  "extra-audio": () => import("./tools/extra-audio-tools").then((mod) => mod.ExtraAudioTools),
  "extra-life-light": () =>
    import("./tools/extra-life-light-tools").then((mod) => mod.ExtraLifeLightTools),
  "extra-local": () => import("./tools/extra-local-tools").then((mod) => mod.ExtraLocalTools),
};
