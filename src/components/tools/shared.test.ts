import { describe, expect, it } from "vitest";
import { isSafeObjectUrl } from "./shared";

describe("object URL validation", () => {
  it("allows only browser blob object URLs", () => {
    expect(isSafeObjectUrl("blob:https://example.com/123")).toBe(true);
    expect(isSafeObjectUrl("blob:null/123")).toBe(true);
  });

  it("rejects HTML, script and remote URL schemes", () => {
    expect(isSafeObjectUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeObjectUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeObjectUrl("https://example.com/image.png")).toBe(false);
    expect(isSafeObjectUrl("not a url")).toBe(false);
  });
});
