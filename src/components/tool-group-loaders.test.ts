import { describe, expect, it } from "vitest";
import { EXECUTOR_MANIFEST } from "@/data/executor-manifest";
import { TOOL_GROUP_LOADERS } from "./tool-group-loaders";

describe("TOOL_GROUP_LOADERS", () => {
  it("为执行清单中的每个活跃工具组提供按需加载器", () => {
    expect(Object.keys(TOOL_GROUP_LOADERS).sort()).toEqual(
      EXECUTOR_MANIFEST.map((group) => group.id).sort()
    );
  });

  // 本用例会一次转译全部工具组组件，耗时随清单增长且受机器负载影响，
  // 与 vitest 默认的 5000ms 上限余量不足，因此显式放宽（同 tools/form-labels.test.tsx）。
  it("每个加载器都能解析出工具组组件", async () => {
    const components = await Promise.all(Object.values(TOOL_GROUP_LOADERS).map((load) => load()));
    expect(components).toHaveLength(EXECUTOR_MANIFEST.length);
    for (const component of components) expect(typeof component).toBe("function");
  }, 30_000);
});
