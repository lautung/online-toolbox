"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import type { ActiveToolExecutorId, ToolExecutorId } from "@/data/types";
import { CatalogFallback } from "./tools/catalog-fallback";
import { ToolSurface } from "./tools/shared";
import { TOOL_GROUP_LOADERS, type ToolGroupComponent, type ToolGroupLoader } from "./tool-group-loaders";

// 工具工作区调度（issue #79）：20 个活跃工具组全部按需加载，访客只下载并
// 水合当前工具所属的组。组内容仍参与服务端渲染（保留工具页可爬取的初始
// HTML），chunk 到达前显示占位。
function ToolGroupLoading() {
  return <p className="tool-loading" role="status">工具加载中…</p>;
}

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

// 就绪标记（issue #79）：当前工具组的 chunk 下载并水合完成后，容器上的
// data-tool-ready 才变为 "true"。工具控件在服务端 HTML 里已可见，但受控输入
// 与事件处理器要等水合，单看可见性无法区分这两个阶段；该属性是应用自有的
// 确定性就绪信号（静态 HTML 与未就绪的组都不带）。
function ReadyToolGroup({ group: Group, toolId }: { group: ToolGroupComponent; toolId: string }) {
  const hydrated = useSyncExternalStore(subscribeNoop, getClientSnapshot, getServerSnapshot);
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
          return <ReadyToolGroup group={Group} toolId={toolId} />;
        },
      })),
    { loading: ToolGroupLoading },
  );
}

// Object.fromEntries 只保证索引签名，无法证明覆盖了每个键；这一处收窄是加载
// 清单（TOOL_GROUP_LOADERS）与调度表一一对应的唯一断言，清单自身的完备性由
// tool-group-loaders.test.ts 对照 EXECUTOR_MANIFEST 守住。
const EXECUTOR_GROUPS = Object.fromEntries(
  Object.entries(TOOL_GROUP_LOADERS).map(([id, load]) => [id, createToolGroup(load)]),
) as Record<ActiveToolExecutorId, ToolGroupComponent>;

export function ToolWorkspace({ executor, title, description, toolId, category }: { executor: ToolExecutorId; title: string; description: string; toolId: string; category: string }) {
  const ActiveTools = executor === "catalog" ? null : EXECUTOR_GROUPS[executor];
  const content = ActiveTools ? <ActiveTools toolId={toolId} /> : <CatalogFallback category={category} title={title} />;
  return <ToolSurface description={description} title={title}>{content}</ToolSurface>;
}
