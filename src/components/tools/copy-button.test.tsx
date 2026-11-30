import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COPY_FAILED_MESSAGE, CopyButton, attemptCopy } from "./shared";

// vitest 在 node 环境运行（见 vitest.config.ts），没有 DOM，无法向 CopyButton
// 派发 click 再断言渲染后的 state。因此把“复制失败如何降级”抽成 attemptCopy，
// 在这里用注入的剪贴板直接验证行为，并用静态渲染覆盖 alert 区域的标记。

function stubClipboard(writeText: () => Promise<void>) {
  vi.stubGlobal("navigator", { clipboard: { writeText } });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("CopyButton copy failure downgrade", () => {
  it("returns the visible fallback message when the clipboard rejects and no onError is given", async () => {
    stubClipboard(() => Promise.reject(new Error("NotAllowedError")));

    await expect(attemptCopy("结果")).resolves.toBe(COPY_FAILED_MESSAGE);
  });

  it("hands the message to onError instead of an inline alert when onError is provided", async () => {
    stubClipboard(() => Promise.reject(new Error("NotAllowedError")));
    const onError = vi.fn();
    const onDone = vi.fn();

    await expect(attemptCopy("结果", { onDone, onError })).resolves.toBe("");

    expect(onError).toHaveBeenCalledWith(COPY_FAILED_MESSAGE);
    expect(onDone).not.toHaveBeenCalled();
  });

  it("calls onDone and reports no failure when the clipboard succeeds", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard(writeText);
    const onDone = vi.fn();

    await expect(attemptCopy("结果", { onDone })).resolves.toBe("");

    expect(writeText).toHaveBeenCalledWith("结果");
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("renders no inline alert before any copy attempt", () => {
    // CopyButton 把 attemptCopy 的返回值原样写进 failure state，只有非空时才渲染
    // ToolError(role="alert")；初始渲染没有 alert 是降级提示不误报的基线。
    const html = renderToStaticMarkup(<CopyButton text="结果" />);

    expect(html).toContain("复制结果");
    expect(html).not.toContain('role="alert"');
  });
});
