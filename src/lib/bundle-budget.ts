import fs from "node:fs";
import path from "node:path";

export const ZERO_CATALOG_PAGES: readonly string[] = [
  "index.html",
  "en.html",
  "search.html",
  "en/search.html",
  "category/dev.html",
  "en/category/dev.html",
  "changelog.html",
];

export interface BundleBudgetLimits {
  readonly maxUniqueFirstLoadBytes: number;
  readonly maxPageBytes: number;
  readonly maxSharedBytes: number;
}

export const DEFAULT_BUNDLE_BUDGET: BundleBudgetLimits = {
  maxUniqueFirstLoadBytes: 820_000,
  maxPageBytes: 800_000,
  maxSharedBytes: 780_000,
};

export interface PageBundleResult {
  readonly page: string;
  readonly chunkPaths: readonly string[];
  readonly totalBytes: number;
  readonly ceilingBytes: number;
  readonly headroomBytes: number;
  readonly overBudget: boolean;
}

export interface BundleBudgetReport {
  readonly ok: boolean;
  readonly outDir: string;
  readonly budget: BundleBudgetLimits;
  readonly uniqueFirstLoadBytes: number;
  readonly uniqueFirstLoadHeadroomBytes: number;
  readonly uniqueChunkCount: number;
  readonly sharedBytes: number;
  readonly sharedHeadroomBytes: number;
  readonly sharedChunkCount: number;
  readonly pages: readonly PageBundleResult[];
  readonly errors: readonly string[];
}

export interface EvaluateBundleBudgetOptions {
  readonly outDir?: string;
  readonly pages?: readonly string[];
  readonly budget?: BundleBudgetLimits;
}

const SCRIPT_SRC_PATTERN = /<script\b[^>]*?\s+src\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;
const CHUNK_PREFIX = "/_next/static/chunks/";

function extractChunkScripts(html: string): string[] {
  const seen = new Set<string>();
  const chunks: string[] = [];

  for (const match of html.matchAll(SCRIPT_SRC_PATTERN)) {
    const rawSrc = match[1] ?? match[2] ?? "";
    const normalized = rawSrc.split(/[?#]/, 1)[0];
    if (!normalized.startsWith(CHUNK_PREFIX) || !normalized.endsWith(".js")) continue;
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    chunks.push(normalized);
  }

  return chunks;
}

function resolveChunkFile(outDir: string, assetPath: string): string | null {
  const resolvedOut = path.resolve(outDir);
  const relativeAsset = assetPath.replace(/^\/+/, "");
  const candidate = path.resolve(resolvedOut, relativeAsset);
  if (!candidate.startsWith(resolvedOut + path.sep)) return null;
  return candidate;
}

function emptyFailureReport(
  outDir: string,
  budget: BundleBudgetLimits,
  message: string
): BundleBudgetReport {
  return {
    ok: false,
    outDir,
    budget,
    uniqueFirstLoadBytes: 0,
    uniqueFirstLoadHeadroomBytes: budget.maxUniqueFirstLoadBytes,
    uniqueChunkCount: 0,
    sharedBytes: 0,
    sharedHeadroomBytes: budget.maxSharedBytes,
    sharedChunkCount: 0,
    pages: [],
    errors: [message],
  };
}

function measurePage(
  outDir: string,
  page: string,
  budget: BundleBudgetLimits,
  chunkSizes: Map<string, number>,
  errors: string[]
): PageBundleResult | null {
  const htmlPath = path.join(outDir, page);
  if (!fs.existsSync(htmlPath) || !fs.statSync(htmlPath).isFile()) {
    errors.push(`Missing static HTML page: ${page}`);
    return null;
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  const chunkPaths = extractChunkScripts(html);
  if (chunkPaths.length === 0) {
    errors.push(`No /_next/static/chunks/*.js script tags found in ${page}`);
    return null;
  }

  let totalBytes = 0;
  for (const chunkPath of chunkPaths) {
    let size = chunkSizes.get(chunkPath);
    if (size === undefined) {
      const chunkFile = resolveChunkFile(outDir, chunkPath);
      if (!chunkFile) {
        errors.push(`Invalid chunk path for ${page}: ${chunkPath}`);
        continue;
      }
      if (!fs.existsSync(chunkFile) || !fs.statSync(chunkFile).isFile()) {
        errors.push(`Missing referenced chunk for ${page}: ${chunkPath}`);
        continue;
      }
      size = fs.statSync(chunkFile).size;
      chunkSizes.set(chunkPath, size);
    }
    totalBytes += size;
  }

  const headroomBytes = budget.maxPageBytes - totalBytes;
  const overBudget = totalBytes > budget.maxPageBytes;

  if (overBudget) {
    errors.push(
      `Page ${page} exceeds budget: ${totalBytes} B > ${budget.maxPageBytes} B (over by ${-headroomBytes} B)`
    );
  }

  return {
    page,
    chunkPaths,
    totalBytes,
    ceilingBytes: budget.maxPageBytes,
    headroomBytes,
    overBudget,
  };
}

export function evaluateBundleBudget(
  options: EvaluateBundleBudgetOptions = {}
): BundleBudgetReport {
  const outDir = options.outDir ?? "out";
  const pages = options.pages ?? ZERO_CATALOG_PAGES;
  const budget = options.budget ?? DEFAULT_BUNDLE_BUDGET;

  if (pages.length === 0) {
    return emptyFailureReport(
      outDir,
      budget,
      "No target HTML pages specified for bundle budget check."
    );
  }

  if (!fs.existsSync(outDir) || !fs.statSync(outDir).isDirectory()) {
    return emptyFailureReport(outDir, budget, `Build output directory not found: ${outDir}`);
  }

  const chunkSizes = new Map<string, number>();
  const pageResults: PageBundleResult[] = [];
  const errors: string[] = [];

  for (const page of pages) {
    const result = measurePage(outDir, page, budget, chunkSizes, errors);
    if (result) pageResults.push(result);
  }

  let uniqueFirstLoadBytes = 0;
  for (const size of chunkSizes.values()) {
    uniqueFirstLoadBytes += size;
  }

  let sharedChunkCount = 0;
  let sharedBytes = 0;
  if (pageResults.length > 0) {
    for (const [chunkPath, size] of chunkSizes.entries()) {
      if (pageResults.every((pageResult) => pageResult.chunkPaths.includes(chunkPath))) {
        sharedChunkCount += 1;
        sharedBytes += size;
      }
    }
  }

  const uniqueFirstLoadHeadroomBytes = budget.maxUniqueFirstLoadBytes - uniqueFirstLoadBytes;
  if (uniqueFirstLoadBytes > budget.maxUniqueFirstLoadBytes) {
    errors.push(
      `Unique first-load JS exceeds budget: ${uniqueFirstLoadBytes} B > ${budget.maxUniqueFirstLoadBytes} B (over by ${-uniqueFirstLoadHeadroomBytes} B)`
    );
  }

  const sharedHeadroomBytes = budget.maxSharedBytes - sharedBytes;
  if (sharedBytes > budget.maxSharedBytes) {
    errors.push(
      `Shared JS exceeds budget: ${sharedBytes} B > ${budget.maxSharedBytes} B (over by ${-sharedHeadroomBytes} B)`
    );
  }

  return {
    ok: errors.length === 0,
    outDir,
    budget,
    uniqueFirstLoadBytes,
    uniqueFirstLoadHeadroomBytes,
    uniqueChunkCount: chunkSizes.size,
    sharedBytes,
    sharedHeadroomBytes,
    sharedChunkCount,
    pages: pageResults,
    errors,
  };
}

function formatByteCount(bytes: number): string {
  const kib = (bytes / 1024).toFixed(1);
  return `${bytes.toLocaleString("en-US")} B (${kib} KiB)`;
}

function formatSignedBytes(bytes: number): string {
  const sign = bytes >= 0 ? "+" : "-";
  const abs = Math.abs(bytes);
  return `${sign}${abs.toLocaleString("en-US")} B`;
}

export function formatBundleBudgetReport(report: BundleBudgetReport): string {
  const status = report.ok ? "PASSED" : "FAILED";
  const lines: string[] = [`Bundle budget ${status} (${report.outDir})`];

  if (report.uniqueChunkCount > 0) {
    lines.push(
      `  Unique first-load JS: ${formatByteCount(report.uniqueFirstLoadBytes)} / ceiling ${formatByteCount(report.budget.maxUniqueFirstLoadBytes)} (headroom ${formatSignedBytes(report.uniqueFirstLoadHeadroomBytes)}; ${report.uniqueChunkCount} unique chunks)`
    );
    lines.push(
      `  Shared JS: ${formatByteCount(report.sharedBytes)} / ceiling ${formatByteCount(report.budget.maxSharedBytes)} (headroom ${formatSignedBytes(report.sharedHeadroomBytes)}; ${report.sharedChunkCount} shared chunks)`
    );
  } else {
    lines.push(
      `  Unique first-load JS: not measured (ceiling ${formatByteCount(report.budget.maxUniqueFirstLoadBytes)})`
    );
    lines.push(
      `  Shared JS: not measured (ceiling ${formatByteCount(report.budget.maxSharedBytes)})`
    );
  }

  if (report.pages.length > 0) {
    lines.push("  Zero-catalog pages:");
    for (const page of report.pages) {
      const pageStatus = page.overBudget ? "FAIL" : "PASS";
      lines.push(
        `    [${pageStatus}] ${page.page}: ${formatByteCount(page.totalBytes)} / ceiling ${formatByteCount(page.ceilingBytes)} (headroom ${formatSignedBytes(page.headroomBytes)}, ${page.chunkPaths.length} chunks)`
      );
    }
  }

  if (report.errors.length > 0) {
    lines.push("  Failures:");
    for (const error of report.errors) {
      lines.push(`    - ${error}`);
    }
  }

  return lines.join("\n");
}
