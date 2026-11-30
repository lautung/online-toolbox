import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

// eslint.config.mjs 的 online-toolbox/zero-catalog-modules 围栏：外壳与轻量
// 客户端模块一旦 import 全量目录（种子、组装后的 ToolDefinition 或注册表），
// 分类页、搜索页与工具页的客户端 bundle 就会被拖入 266 条工具定义。
// 这里直接跑 ESLint 校验配置本身，避免围栏静默回退成只禁 seeds。

const cwd = fileURLToPath(new URL("../..", import.meta.url));

const FENCED_FILES = [
  "src/components/app-shell.tsx",
  "src/components/home-client.tsx",
  "src/components/directory-client.tsx",
  "src/lib/visitor-state.ts",
];

const CATALOG_IMPORTS = [
  { specifier: "@/data/tools", member: "toolDefinitions" },
  { specifier: "@/data/expanded-tool-seeds", member: "expandedToolSeeds" },
  { specifier: "@/lib/tool-registry", member: "toolRegistry" },
];

describe("zero-catalog ESLint fence", () => {
  it("rejects every full-catalog entry point from shell modules", async () => {
    const eslint = new ESLint({ cwd });
    const failures: string[] = [];

    for (const filePath of FENCED_FILES) {
      for (const { specifier, member } of CATALOG_IMPORTS) {
        const [result] = await eslint.lintText(
          `import { ${member} } from "${specifier}";\nexport const value = ${member};\n`,
          { filePath, warnIgnored: false }
        );
        const restricted = result.messages.some(
          (message) => message.ruleId === "no-restricted-imports"
        );
        if (!restricted) failures.push(`${filePath}: ${specifier}`);
      }
    }

    expect(failures).toEqual([]);
  }, 60_000);
});
