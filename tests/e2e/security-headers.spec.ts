import { expect, test, type Page } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import { encodeWav } from "../../src/lib/audio-pcm";
import { gotoTool } from "./helpers";

interface RecordedCspViolation {
  violatedDirective: string;
  effectiveDirective: string;
  blockedURI: string;
  sourceFile: string;
}

const TINY_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

async function createMinimalPdfBuffer(label: string): Promise<Buffer> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([200, 200]);
  page.drawText(label, { x: 24, y: 120, size: 16 });
  return Buffer.from(await doc.save());
}

function createMinimalWavBuffer(): Buffer {
  const sampleRate = 8000;
  const frameCount = 800; // 0.1s mono PCM
  const samples = new Float32Array(frameCount);
  for (let i = 0; i < frameCount; i += 1) {
    samples[i] = Math.sin((2 * Math.PI * 440 * i) / sampleRate) * 0.25;
  }
  return Buffer.from(encodeWav({ sampleRate, channels: [samples] }));
}

function parseCspDirectives(cspHeader: string): Map<string, string[]> {
  const directives = new Map<string, string[]>();
  for (const rawPart of cspHeader.split(";")) {
    const part = rawPart.trim();
    if (!part) continue;
    const [name, ...values] = part.split(/\s+/u);
    if (name) directives.set(name.toLowerCase(), values);
  }
  return directives;
}

async function attachRuntimeGuard(page: Page) {
  const pageErrors: string[] = [];
  const runtimeViolations: RecordedCspViolation[] = [];

  await page.addInitScript(() => {
    const key = "__cspViolations";
    const win = window as unknown as Record<string, unknown>;
    if (!Array.isArray(win[key])) {
      win[key] = [];
    }
    document.addEventListener("securitypolicyviolation", (event) => {
      (win[key] as RecordedCspViolation[]).push({
        violatedDirective: event.violatedDirective,
        effectiveDirective: event.effectiveDirective,
        blockedURI: event.blockedURI,
        sourceFile: event.sourceFile,
      });
    });
  });

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  const drainViolations = async () => {
    const captured = await page.evaluate(() => {
      const win = window as unknown as Record<string, RecordedCspViolation[] | undefined>;
      const list = win.__cspViolations ?? [];
      win.__cspViolations = [];
      return list;
    });
    runtimeViolations.push(...captured);
  };

  return {
    async assertClean() {
      await drainViolations();
      expect(runtimeViolations, "Expected zero CSP violations").toEqual([]);
      expect(pageErrors, "Expected zero uncaught page errors").toEqual([]);
    },
  };
}

function assertSecurityHeaders(headers: Record<string, string>) {
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-frame-options"]).toBe("DENY");

  const permissions = headers["permissions-policy"] ?? "";
  expect(permissions).toContain("camera=()");
  expect(permissions).toContain("microphone=()");
  expect(permissions).toContain("geolocation=()");
  expect(permissions).toContain("payment=()");
  expect(permissions).toContain("usb=()");

  const csp = headers["content-security-policy"] ?? "";
  expect(csp.length).toBeGreaterThan(0);
  expect(csp).not.toMatch(/[\r\n]/u);

  const directives = parseCspDirectives(csp);
  expect(directives.get("default-src")).toEqual(["'self'"]);
  expect(directives.get("connect-src")).toEqual(["'self'"]);
  expect(directives.get("object-src")).toEqual(["'none'"]);
  expect(directives.get("base-uri")).toEqual(["'self'"]);
  expect(directives.get("form-action")).toEqual(["'self'"]);
  expect(directives.get("frame-ancestors")).toEqual(["'none'"]);

  expect(directives.get("script-src")).toEqual(
    expect.arrayContaining(["'self'", "'unsafe-inline'"])
  );
  expect(directives.get("style-src")).toEqual(
    expect.arrayContaining(["'self'", "'unsafe-inline'"])
  );
  expect(directives.get("img-src")).toEqual(expect.arrayContaining(["'self'", "data:", "blob:"]));
  expect(directives.get("media-src")).toEqual(expect.arrayContaining(["'self'", "blob:", "data:"]));
  expect(directives.get("font-src")).toEqual(expect.arrayContaining(["'self'", "data:"]));
  expect(directives.get("worker-src")).toEqual(expect.arrayContaining(["'self'", "blob:"]));
  expect(directives.get("frame-src")).toEqual(expect.arrayContaining(["'self'", "blob:"]));
}

test.describe("Security headers and pragmatic static CSP", () => {
  test("Pages preview serves security headers on static routes and preserves immutable static asset caching", async ({
    request,
  }) => {
    for (const route of ["/", "/en", "/tools/base64"]) {
      const response = await request.get(route);
      expect(response.status(), `Expected 200 on ${route}`).toBe(200);
      assertSecurityHeaders(response.headers());
    }

    const homeHtml = await (await request.get("/")).text();
    const staticAssetMatch = homeHtml.match(/\/_next\/static\/[^"'\s<>]+/u);
    expect(
      staticAssetMatch,
      "Expected at least one /_next/static/* asset in home HTML"
    ).not.toBeNull();
    const assetPath = staticAssetMatch![0];

    const assetResponse = await request.get(assetPath);
    expect(assetResponse.status()).toBe(200);
    const assetHeaders = assetResponse.headers();
    assertSecurityHeaders(assetHeaders);
    expect(assetHeaders["cache-control"]).toContain("public");
    expect(assetHeaders["cache-control"]).toContain("max-age=31536000");
    expect(assetHeaders["cache-control"]).toContain("immutable");
  });

  test("theme persistence, stats APIs, PDF tools, image/audio/SVG previews run with zero CSP violations or page errors", async ({
    page,
  }) => {
    const guard = await attachRuntimeGuard(page);

    // 1. Theme toggle + reload + stats GET on / and /en
    const topResponsePromise = page.waitForResponse(
      (res) => res.url().includes("/api/stats/top") && res.request().method() === "GET"
    );
    await page.goto("/");
    expect((await topResponsePromise).status()).toBe(200);
    await page.getByRole("button", { name: "切换主题" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await guard.assertClean();

    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Toggle theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await guard.assertClean();

    // 2. Stats POST event when opening a tool
    const eventResponsePromise = page.waitForResponse(
      (res) => res.url().includes("/api/stats/events") && res.request().method() === "POST"
    );
    await gotoTool(page, "base64");
    expect((await eventResponsePromise).status()).toBe(204);
    await guard.assertClean();

    // Avoid polluting shared local D1 ranking (smoke.spec.ts asserts base64 ranks first).
    await page.route("**/api/stats/events", (route) => route.fulfill({ status: 204 }));

    // 3. Real PDF processing: pdf-merge (pdf-lib) and pdf-to-img (pdfjs-dist Web Worker + canvas + blob img)
    const pdfOne = await createMinimalPdfBuffer("Page One");
    const pdfTwo = await createMinimalPdfBuffer("Page Two");

    await gotoTool(page, "pdf-merge");
    await page.locator('input[type="file"]').setInputFiles([
      { name: "one.pdf", mimeType: "application/pdf", buffer: pdfOne },
      { name: "two.pdf", mimeType: "application/pdf", buffer: pdfTwo },
    ]);
    await page.getByRole("button", { name: "合并 PDF" }).click();
    await expect(page.locator(".result-box")).toContainText("已生成合并文件，可以下载。");
    await guard.assertClean();

    await gotoTool(page, "pdf-to-img");
    await page.locator('input[type="file"]').setInputFiles({
      name: "sample.pdf",
      mimeType: "application/pdf",
      buffer: pdfOne,
    });
    await page.getByRole("button", { name: "转为 PNG" }).click();
    const pdfPreviewImg = page.locator('img[alt="PDF 页面转出的 PNG 预览"]');
    await expect(pdfPreviewImg).toBeVisible();
    await expect(pdfPreviewImg).toHaveAttribute("src", /^blob:/u);
    await guard.assertClean();

    // 4. Image compression preview (blob: URL + canvas + <img>) & image-to-PDF iframe preview (blob: URL)
    const pngBuffer = Buffer.from(TINY_PNG_BASE64, "base64");
    await gotoTool(page, "image-compress");
    await page.locator('input[type="file"]').setInputFiles({
      name: "tiny.png",
      mimeType: "image/png",
      buffer: pngBuffer,
    });
    await page.getByRole("button", { name: "开始压缩" }).click();
    const compressedImg = page.locator('img[alt="处理后的图片预览"]');
    await expect(compressedImg).toBeVisible();
    await expect(compressedImg).toHaveAttribute("src", /^blob:/u);
    await guard.assertClean();

    await gotoTool(page, "img-to-pdf");
    await page.locator('input[type="file"]').setInputFiles({
      name: "tiny.png",
      mimeType: "image/png",
      buffer: pngBuffer,
    });
    await page.getByRole("button", { name: "生成 PDF" }).click();
    const pdfIframe = page.locator('iframe[title="生成的 PDF 预览"]');
    await expect(pdfIframe).toBeVisible();
    await expect(pdfIframe).toHaveAttribute("src", /^blob:/u);
    await guard.assertClean();

    // 5. Audio trim preview (Web Audio decodeAudioData + WAV encode + <audio src="blob:...">)
    const wavBuffer = createMinimalWavBuffer();
    await gotoTool(page, "audio-trim");
    await page.locator('input[type="file"]').setInputFiles({
      name: "tone.wav",
      mimeType: "audio/wav",
      buffer: wavBuffer,
    });
    await expect(page.locator(".file-info")).toContainText("tone.wav");
    await page.getByRole("button", { name: /处理并导出/ }).click();
    const audioPreview = page.locator("audio");
    await expect(audioPreview).toBeVisible();
    await expect(audioPreview).toHaveAttribute("src", /^blob:/u);
    await guard.assertClean();

    // 6. SVG editor preview (inline SVG markup) + placeholder data URI / blob preview
    await gotoTool(page, "svg-edit");
    await expect(page.locator("svg circle")).toHaveCount(1);
    await guard.assertClean();

    await gotoTool(page, "placeholder");
    await page.getByRole("button", { name: "生成占位图" }).click();
    await expect(page.locator('img[alt="生成的占位图"]')).toHaveAttribute("src", /^blob:/u);
    await guard.assertClean();
  });
});
