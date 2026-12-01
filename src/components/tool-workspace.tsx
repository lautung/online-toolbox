"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import type { ToolExecutorId } from "@/data/types";
import type { Messages } from "@/i18n/messages";
import { ToolErrorBoundary } from "./tool-error-boundary";
import { CatalogFallback } from "./tools/catalog-fallback";
import { ToolSurface } from "./tools/shared";
import {
  TOOL_GROUP_LOADERS,
  type ToolGroupComponent,
  type ToolGroupLoader,
} from "./tool-group-loaders";

// 工具工作区调度（issue #79）：20 个活跃工具组全部按需加载，访客只下载并
// 水合当前工具所属的组。组内容仍参与服务端渲染（保留工具页可爬取的初始
// HTML），chunk 到达前显示占位。
// 工作区仍是中文（docs/adr/0007）：调度表在模块加载时创建一次，加载文案
// 因此固定为中文，与工作区正文一致；英文站由工具页头部说明这一点。
function ToolGroupLoading() {
  return (
    <p className="tool-loading" role="status">
      工具加载中…
    </p>
  );
}

const subscribeNoop = () => () => {};
const getClientHydratedSnapshot = () => true;
const getServerHydratedSnapshot = () => false;

// 水合标记（issue #79）：当前工具组的 chunk 下载并水合完成后，容器上的
// data-tool-ready 才变为 "true"。工具控件在服务端 HTML 里已可见，但受控输入
// 与事件处理器要等水合，单看可见性无法区分这两个阶段；该属性是应用自有的
// 确定性“已水合”信号（静态 HTML 与未水合的组都不带）。属性名保持
// data-tool-ready，E2E helper 依赖它。
function HydratedToolGroup({
  group: Group,
  toolId,
}: {
  group: ToolGroupComponent;
  toolId: string;
}) {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getClientHydratedSnapshot,
    getServerHydratedSnapshot
  );
  return (
    <div data-tool-ready={hydrated ? "true" : undefined}>
      <Group toolId={toolId} />
    </div>
  );
}

function createToolGroup(load: ToolGroupLoader) {
  return dynamic<{ toolId: string }>(
    () =>
      load().then((Group) => ({
        default: function ToolGroup({ toolId }: { toolId: string }) {
          return <HydratedToolGroup group={Group} toolId={toolId} />;
        },
      })),
    { loading: ToolGroupLoading }
  );
}

// 调度表由唯一加载清单（TOOL_GROUP_LOADERS，类型即 Record<ActiveToolExecutorId,
// ToolGroupLoader>）派生：键集合与键类型都来自入参，遍历一次即为每个活跃执行器
// 创建 dynamic 组件。TypeScript 无法在泛型上下文里证明 for...in 覆盖了所有键，
// 因此返回 Partial 视图（不再用 `as Record<...>` 断言掩盖这一点）；键的完备性由
// TOOL_GROUP_LOADERS 的 Record 类型和 tool-group-loaders.test.ts 共同保证。
function createToolGroupRegistry<K extends string>(
  loaders: Record<K, ToolGroupLoader>
): Readonly<Partial<Record<K, ToolGroupComponent>>> {
  const groups: Partial<Record<K, ToolGroupComponent>> = {};
  for (const id in loaders) groups[id] = createToolGroup(loaders[id]);
  return Object.freeze(groups);
}

const EXECUTOR_GROUPS = createToolGroupRegistry(TOOL_GROUP_LOADERS);

export function ToolWorkspace({
  executor,
  title,
  description,
  toolId,
  category,
  errorMessages,
}: {
  executor: ToolExecutorId;
  title: string;
  description: string;
  toolId: string;
  category: string;
  errorMessages: Messages["toolError"];
}) {
  // 活跃执行器的键由 TOOL_GROUP_LOADERS 的 Record 类型保证存在；`?? null` 只用于
  // 把 Partial 视图收窄成可渲染组件，不会落到目录回落分支。
  const ActiveTools = executor === "catalog" ? null : (EXECUTOR_GROUPS[executor] ?? null);
  const content = ActiveTools ? (
    <ActiveTools toolId={toolId} />
  ) : (
    <CatalogFallback category={category} title={title} />
  );
  return (
    <ToolSurface description={description} title={title}>
      <ToolErrorBoundary messages={errorMessages} toolId={toolId}>
        {content}
      </ToolErrorBoundary>
    </ToolSurface>
  );
}
