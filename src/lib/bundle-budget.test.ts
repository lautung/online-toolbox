import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { evaluateBundleBudget, formatBundleBudgetReport } from "./bundle-budget";

const tempDirs: string[] = [];

function createTempOutDir(): string {
  const dir = mkdtempSync(path.join(tmpdir(), "bundle-budget-test-"));
  tempDirs.push(dir);
  return dir;
}

function writeOutFile(outDir: string, relativePath: string, content: string | Buffer): void {
  const fullPath = path.join(outDir, relativePath);
  mkdirSync(path.dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content);
}

function makeHtml(chunkPaths: readonly string[]): string {
  const scripts = chunkPaths.map((src) => `<script src="${src}" async=""></script>`).join("\n");
  return `<!doctype html><html><head>${scripts}</head><body><script id="inline">console.log(1)</script></body></html>`;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
});

describe("evaluateBundleBudget", () => {
  it("passes when unique first-load and per-page JS bytes are within declared ceilings", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(1000, "a"));
    writeOutFile(outDir, "_next/static/chunks/zh.js", Buffer.alloc(200, "b"));
    writeOutFile(outDir, "_next/static/chunks/en.js", Buffer.alloc(300, "c"));

    writeOutFile(
      outDir,
      "index.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/zh.js"])
    );
    writeOutFile(
      outDir,
      "en.html",
      makeHtml([
        "/_next/static/chunks/shared.js",
        "/_next/static/chunks/shared.js",
        "/_next/static/chunks/en.js",
      ])
    );

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "en.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1600,
        maxPageBytes: 1350,
        maxSharedBytes: 1100,
      },
    });

    expect(report.ok).toBe(true);
    expect(report.errors).toEqual([]);
    expect(report.uniqueFirstLoadBytes).toBe(1500);
    expect(report.uniqueFirstLoadHeadroomBytes).toBe(100);
    expect(report.uniqueChunkCount).toBe(3);
    expect(report.sharedBytes).toBe(1000);
    expect(report.sharedHeadroomBytes).toBe(100);
    expect(report.sharedChunkCount).toBe(1);
    expect(report.pages).toEqual([
      {
        page: "index.html",
        chunkPaths: ["/_next/static/chunks/shared.js", "/_next/static/chunks/zh.js"],
        totalBytes: 1200,
        ceilingBytes: 1350,
        headroomBytes: 150,
        overBudget: false,
      },
      {
        page: "en.html",
        chunkPaths: ["/_next/static/chunks/shared.js", "/_next/static/chunks/en.js"],
        totalBytes: 1300,
        ceilingBytes: 1350,
        headroomBytes: 50,
        overBudget: false,
      },
    ]);
  });

  it("fails when a zero-catalog page exceeds maxPageBytes", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(1000, "a"));
    writeOutFile(outDir, "_next/static/chunks/leaked-catalog.js", Buffer.alloc(500, "b"));

    writeOutFile(outDir, "index.html", makeHtml(["/_next/static/chunks/shared.js"]));
    writeOutFile(
      outDir,
      "search.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/leaked-catalog.js"])
    );

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "search.html"],
      budget: {
        maxUniqueFirstLoadBytes: 2000,
        maxPageBytes: 1200,
        maxSharedBytes: 1500,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.pages[0]?.overBudget).toBe(false);
    expect(report.pages[1]?.overBudget).toBe(true);
    expect(report.pages[1]?.headroomBytes).toBe(-300);
    expect(report.errors.some((error) => error.includes("search.html"))).toBe(true);
  });

  it("fails when unique first-load JS exceeds maxUniqueFirstLoadBytes even if each page passes", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(700, "a"));
    writeOutFile(outDir, "_next/static/chunks/zh.js", Buffer.alloc(200, "b"));
    writeOutFile(outDir, "_next/static/chunks/en.js", Buffer.alloc(250, "c"));

    writeOutFile(
      outDir,
      "index.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/zh.js"])
    );
    writeOutFile(
      outDir,
      "en.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/en.js"])
    );

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "en.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1100,
        maxPageBytes: 1000,
        maxSharedBytes: 1000,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.uniqueFirstLoadBytes).toBe(1150);
    expect(report.uniqueFirstLoadHeadroomBytes).toBe(-50);
    expect(report.errors.some((error) => error.toLowerCase().includes("unique first-load"))).toBe(
      true
    );
  });

  it("fails when shared JS exceeds maxSharedBytes even if unique and per-page budgets pass", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(900, "a"));
    writeOutFile(outDir, "_next/static/chunks/zh.js", Buffer.alloc(100, "b"));
    writeOutFile(outDir, "_next/static/chunks/en.js", Buffer.alloc(150, "c"));

    writeOutFile(
      outDir,
      "index.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/zh.js"])
    );
    writeOutFile(
      outDir,
      "en.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/en.js"])
    );

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "en.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1500,
        maxPageBytes: 1200,
        maxSharedBytes: 850,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.sharedBytes).toBe(900);
    expect(report.sharedHeadroomBytes).toBe(-50);
    expect(report.errors.some((error) => error.includes("Shared JS exceeds budget"))).toBe(true);
  });

  it("fails cleanly when the build output directory is missing", () => {
    const missingDir = path.join(tmpdir(), `nonexistent-out-${Date.now()}`);

    const report = evaluateBundleBudget({
      outDir: missingDir,
      pages: ["index.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1000,
        maxPageBytes: 1000,
        maxSharedBytes: 1000,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.pages).toEqual([]);
    expect(report.errors.some((error) => error.includes(missingDir))).toBe(true);
  });

  it("fails cleanly when a required static HTML page is missing", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(500, "a"));
    writeOutFile(outDir, "index.html", makeHtml(["/_next/static/chunks/shared.js"]));

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "en/search.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1000,
        maxPageBytes: 1000,
        maxSharedBytes: 1000,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.errors.some((error) => error.includes("en/search.html"))).toBe(true);
  });

  it("fails cleanly when a referenced chunk file is missing on disk", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(500, "a"));
    writeOutFile(
      outDir,
      "index.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/missing.js"])
    );

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1000,
        maxPageBytes: 1000,
        maxSharedBytes: 1000,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.errors.some((error) => error.includes("missing.js"))).toBe(true);
  });

  it("fails cleanly when an HTML page references zero Next.js chunk scripts", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "index.html", "<!doctype html><html><body>No scripts</body></html>");

    const report = evaluateBundleBudget({
      outDir,
      pages: ["index.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1000,
        maxPageBytes: 1000,
        maxSharedBytes: 1000,
      },
    });

    expect(report.ok).toBe(false);
    expect(report.errors.some((error) => error.includes("index.html"))).toBe(true);
  });
});

describe("formatBundleBudgetReport", () => {
  it("formats measured bytes, ceiling bytes, and remaining headroom for passing and failing reports", () => {
    const outDir = createTempOutDir();
    writeOutFile(outDir, "_next/static/chunks/shared.js", Buffer.alloc(1000, "a"));
    writeOutFile(outDir, "_next/static/chunks/extra.js", Buffer.alloc(500, "b"));
    writeOutFile(outDir, "index.html", makeHtml(["/_next/static/chunks/shared.js"]));
    writeOutFile(
      outDir,
      "search.html",
      makeHtml(["/_next/static/chunks/shared.js", "/_next/static/chunks/extra.js"])
    );

    const passReport = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "search.html"],
      budget: {
        maxUniqueFirstLoadBytes: 2000,
        maxPageBytes: 1800,
        maxSharedBytes: 1200,
      },
    });
    const passText = formatBundleBudgetReport(passReport);

    expect(passText).toContain("PASSED");
    expect(passText).toContain("1,500 B");
    expect(passText).toContain("2,000 B");
    expect(passText).toContain("+500 B");
    expect(passText).toContain("Shared JS: 1,000 B");
    expect(passText).toContain("1,200 B");
    expect(passText).toContain("+200 B");
    expect(passText).toContain("index.html");
    expect(passText).toContain("search.html");

    const failReport = evaluateBundleBudget({
      outDir,
      pages: ["index.html", "search.html"],
      budget: {
        maxUniqueFirstLoadBytes: 1400,
        maxPageBytes: 1200,
        maxSharedBytes: 900,
      },
    });
    const failText = formatBundleBudgetReport(failReport);

    expect(failText).toContain("FAILED");
    expect(failText).toContain("-100 B");
    expect(failText).toContain("-300 B");
    expect(failText).toContain("Shared JS exceeds budget");
    expect(failText).toContain("search.html");
  });
});
