import { evaluateBundleBudget, formatBundleBudgetReport } from "../src/lib/bundle-budget.ts";

const outDir = process.argv[2] ?? "out";
const report = evaluateBundleBudget({ outDir });
const formatted = formatBundleBudgetReport(report);

if (report.ok) {
  console.log(formatted);
} else {
  console.error(formatted);
  process.exitCode = 1;
}
