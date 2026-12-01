import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    coverage: {
      provider: "v8",
      include: ["src/lib/**/*.ts"],
      exclude: ["**/*.test.*", "**/*.d.ts", "**/*.tsx"],
      reporter: ["text", "text-summary"],
      // Anti-regression gate set 2-3 percentage points below the 2026-12-01 baseline
      // (statements 89.47%, branches 79.63%, functions 96.22%, lines 92.20%).
      thresholds: {
        statements: 87,
        branches: 77,
        functions: 94,
        lines: 90,
      },
    },
  },
});
