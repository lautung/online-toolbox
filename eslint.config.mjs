import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    name: "online-toolbox/zero-catalog-modules",
    files: [
      "src/components/app-shell.tsx",
      "src/components/sidebar-nav.tsx",
      "src/components/topbar-search.tsx",
      "src/components/directory-client.tsx",
      "src/components/home-client.tsx",
      "src/lib/visitor-state.ts",
      "src/lib/tool-search.ts",
      "src/lib/shell-navigation.ts",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              // 全量目录的三条入口：种子快照、组装后的 ToolDefinition 数组与注册表。
              // 任何一个都会把 266 个工具定义拉进客户端 bundle，因此一并封禁。
              group: ["**/expanded-tool-seeds", "**/data/tools", "**/tool-registry"],
              message:
                "Keep persistent shell and zero-catalog modules free of the full tool catalog; consume ShellData, filterTools, or visitor-state instead.",
            },
          ],
        },
      ],
    },
  },
  {
    name: "online-toolbox/tool-shared-object-url",
    files: ["src/components/tools/**/*.{ts,tsx}"],
    ignores: ["src/components/tools/shared.tsx"],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "URL",
          property: "createObjectURL",
          message:
            "Use useObjectUrl, downloadBlob, or loadImage from ./shared to prevent blob URL leaks.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".open-next/**",
    ".wrangler/**",
    "out/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
    "cloudflare-env.d.ts",
  ]),
  eslintConfigPrettier,
]);
