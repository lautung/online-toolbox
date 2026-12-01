import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import EnRouteError from "../../app/(en)/en/error";
import ZhRouteError from "../../app/(zh)/error";
import GlobalError from "../../app/global-error";
import { ToolErrorBoundary, ToolErrorFallback } from "@/components/tool-error-boundary";
import { ToolWorkspace } from "@/components/tool-workspace";
import { getMessages } from "@/i18n/messages";
import {
  captureToolError,
  createToolErrorBoundaryState,
  resetToolError,
  syncToolErrorBoundary,
} from "./error-boundary";

describe("tool error boundary state contract", () => {
  it("starts clean for a given toolId", () => {
    expect(createToolErrorBoundaryState("json")).toEqual({
      hasError: false,
      errorMessage: null,
      toolId: "json",
      resetCount: 0,
    });
  });

  it("captures an Error message and preserves toolId", () => {
    const initial = createToolErrorBoundaryState("json");
    const errored = captureToolError(initial, new Error("解析失败"), "工具渲染失败");

    expect(errored).toEqual({
      hasError: true,
      errorMessage: "解析失败",
      toolId: "json",
      resetCount: 0,
    });
  });

  it("falls back to the provided message for non-Error or empty throws", () => {
    const initial = createToolErrorBoundaryState("json");

    expect(captureToolError(initial, "unexpected string", "工具渲染失败").errorMessage).toBe(
      "工具渲染失败"
    );
    expect(captureToolError(initial, new Error(""), "工具渲染失败").errorMessage).toBe(
      "工具渲染失败"
    );
  });

  it("clears the error and bumps resetCount on manual reset", () => {
    const errored = captureToolError(
      createToolErrorBoundaryState("json"),
      new Error("boom"),
      "fallback"
    );
    const reset = resetToolError(errored);

    expect(reset).toEqual({
      hasError: false,
      errorMessage: null,
      toolId: "json",
      resetCount: 1,
    });
  });

  it("automatically clears error state when toolId changes and stays stable when unchanged", () => {
    const errored = captureToolError(
      createToolErrorBoundaryState("json"),
      new Error("boom"),
      "fallback"
    );

    expect(syncToolErrorBoundary(errored, "json")).toBe(errored);
    expect(syncToolErrorBoundary(errored, "base64")).toEqual({
      hasError: false,
      errorMessage: null,
      toolId: "base64",
      resetCount: 0,
    });
  });
});

describe("ToolErrorBoundary and ToolWorkspace fallback", () => {
  it("maps React error boundary lifecycle methods onto the state contract", () => {
    const derivedError = ToolErrorBoundary.getDerivedStateFromError(new Error("格式异常"));
    expect(derivedError.hasError).toBe(true);
    expect(derivedError.errorMessage).toBe("格式异常");

    const erroredState = {
      ...createToolErrorBoundaryState("json"),
      ...derivedError,
    };
    const unchanged = ToolErrorBoundary.getDerivedStateFromProps(
      { toolId: "json", messages: getMessages("zh-CN").toolError, children: null },
      erroredState
    );
    expect(unchanged).toBeNull();

    const switched = ToolErrorBoundary.getDerivedStateFromProps(
      { toolId: "base64", messages: getMessages("zh-CN").toolError, children: null },
      erroredState
    );
    expect(switched).toEqual(createToolErrorBoundaryState("base64"));
  });

  it("renders tool children normally when no error is captured", () => {
    const html = renderToStaticMarkup(
      createElement(ToolWorkspace, {
        executor: "catalog",
        title: "测试工具",
        description: "本地处理测试",
        toolId: "test-tool",
        category: "dev",
        errorMessages: getMessages("zh-CN").toolError,
      })
    );

    expect(html).toContain("测试工具");
    expect(html).not.toContain('data-tool-error-boundary="true"');
  });

  it("renders recoverable tool fallback UI with reset and reload actions in both locales", () => {
    const zhHtml = renderToStaticMarkup(
      createElement(ToolErrorFallback, {
        errorDetail: "输入超出范围",
        messages: getMessages("zh-CN").toolError,
        onReset: vi.fn(),
        onReload: vi.fn(),
      })
    );
    expect(zhHtml).toContain('role="alert"');
    expect(zhHtml).toContain("输入超出范围");
    expect(zhHtml).toContain(getMessages("zh-CN").toolError.resetTool);
    expect(zhHtml).toContain(getMessages("zh-CN").toolError.reloadPage);

    const enHtml = renderToStaticMarkup(
      createElement(ToolErrorFallback, {
        errorDetail: null,
        messages: getMessages("en").toolError,
        onReset: vi.fn(),
        onReload: vi.fn(),
      })
    );
    expect(enHtml).toContain('role="alert"');
    expect(enHtml).toContain(getMessages("en").toolError.fallbackMessage);
    expect(enHtml).toContain(getMessages("en").toolError.resetTool);
    expect(enHtml).toContain(getMessages("en").toolError.reloadPage);
  });
});

describe("bilingual route-level and global error fallbacks", () => {
  it("renders Chinese route error fallback with retry and root home link", () => {
    const html = renderToStaticMarkup(
      createElement(ZhRouteError, {
        error: new Error("路由渲染失败"),
        retry: vi.fn(),
      })
    );

    const t = getMessages("zh-CN").routeError;
    expect(html).toContain('role="alert"');
    expect(html).toContain(t.title);
    expect(html).toContain(t.body);
    expect(html).toContain(t.retry);
    expect(html).toContain(t.backHome);
    expect(html).toContain('href="/"');
    expect(html).toContain("路由渲染失败");
  });

  it("renders English route error fallback with retry and /en home link", () => {
    const html = renderToStaticMarkup(
      createElement(EnRouteError, {
        error: new Error("Route crashed"),
        retry: vi.fn(),
      })
    );

    const t = getMessages("en").routeError;
    expect(html).toContain('role="alert"');
    expect(html).toContain(t.title);
    expect(html).toContain(t.body);
    expect(html).toContain(t.retry);
    expect(html).toContain(t.backHome);
    expect(html).toContain('href="/en"');
    expect(html).toContain("Route crashed");
  });

  it("renders global error fallback as a full HTML document with recovery controls", () => {
    const html = renderToStaticMarkup(
      createElement(GlobalError, {
        error: new Error("Root failure"),
        retry: vi.fn(),
      })
    );

    const t = getMessages("zh-CN").routeError;
    expect(html).toContain("<html");
    expect(html).toContain('lang="zh-CN"');
    expect(html).toContain("<body>");
    expect(html).toContain(t.globalTitle);
    expect(html).toContain(t.globalBody);
    expect(html).toContain(t.retry);
    expect(html).toContain(t.reloadPage);
    expect(html).toContain('href="/"');
  });

  it("keeps all Chinese and English error fallback copy free of GLOSSARY.md avoided terms", () => {
    const glossary = fs.readFileSync(path.resolve(process.cwd(), "GLOSSARY.md"), "utf8");
    const zhAvoided = glossary.split("\n").flatMap((line) => {
      const match = line.match(/^_Avoid_:\s*(.+)$/);
      return match
        ? match[1]
            .split("、")
            .map((term) => term.replace(/（[^）]*）/g, "").trim())
            .filter(Boolean)
        : [];
    });
    const enAvoided = glossary.split("\n").flatMap((line) => {
      const match = line.match(/^_Avoid \(en\)_:\s*(.+?)(?:（用 \*\*.+?\*\*）)?$/);
      return match
        ? match[1]
            .split(",")
            .map((term) => term.replace(/\s*\([^)]*\)\s*$/, "").trim())
            .filter(Boolean)
        : [];
    });

    const zhCopy = [
      ...Object.values(getMessages("zh-CN").toolError),
      ...Object.values(getMessages("zh-CN").routeError),
    ].join("\n");
    const enCopy = [
      ...Object.values(getMessages("en").toolError),
      ...Object.values(getMessages("en").routeError),
    ].join("\n");

    expect(zhAvoided.filter((term) => zhCopy.includes(term))).toEqual([]);
    const enOffenders = enAvoided.filter((term) => {
      const boundary = new RegExp(
        `(^|[^A-Za-z])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^A-Za-z]|$)`,
        "i"
      );
      return boundary.test(enCopy);
    });
    expect(enOffenders).toEqual([]);
  });
});
