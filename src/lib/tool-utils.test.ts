import { describe, expect, it } from "vitest";
import {
  addDays,
  calculateBmi,
  decodeBase64,
  differenceInDays,
  encodeBase64,
  evaluateArithmeticExpression,
} from "./tool-utils";

describe("local tool utilities", () => {
  it("round-trips Unicode text through Base64", () => {
    const encoded = encodeBase64("工具箱 · hello");
    expect(decodeBase64(encoded)).toBe("工具箱 · hello");
  });

  it("supports URL-safe Base64 encoding and pads lenient decoding (ticket #19)", () => {
    expect(encodeBase64("???")).toBe("Pz8/");
    expect(encodeBase64("???", true)).toBe("Pz8_");
    expect(encodeBase64("ab")).toBe("YWI=");
    expect(encodeBase64("ab", true)).toBe("YWI");
    expect(decodeBase64("Pz8_")).toBe("???");
    expect(decodeBase64("Pz8/")).toBe("???");
    expect(decodeBase64("YWI")).toBe("ab");
    expect(decodeBase64(encodeBase64("hello", true))).toBe("hello");
    expect(decodeBase64("YW J=")).toBe("ab"); // 去空白 + 自动补 =
  });

  it("calculates BMI and date differences", () => {
    expect(calculateBmi(68, 175)).toBeCloseTo(22.204, 2);
    expect(differenceInDays("2026-08-01", "2026-08-09")).toBe(8);
    expect(addDays("2026-08-01", 8)).toBe("2026-08-09");
    expect(addDays("2026-08-01", -1)).toBe("2026-07-31");
    expect(Number.isNaN(differenceInDays("2026-02-30", "2026-03-01"))).toBe(true);
  });

  it("evaluates arithmetic expressions without Function/eval", () => {
    expect(evaluateArithmeticExpression("(15 + 25) * 2")).toBe(80);
    expect(evaluateArithmeticExpression("(120 + 80) * 1.13")).toBeCloseTo(226, 10);
    expect(evaluateArithmeticExpression("10 - 3 * 2 + 8 / 4 - 5 % 3")).toBe(4);
    expect(evaluateArithmeticExpression("-3 + +5 * -(2 - 4)")).toBe(7);
    expect(evaluateArithmeticExpression(".5 + 1.5")).toBe(2);
    expect(Number.isFinite(evaluateArithmeticExpression("1 / 0"))).toBe(false);
    expect(() => evaluateArithmeticExpression("")).toThrow();
    expect(() => evaluateArithmeticExpression("()")).toThrow();
    expect(() => evaluateArithmeticExpression("(1 + 2")).toThrow();
    expect(() => evaluateArithmeticExpression("1 + * 2")).toThrow();
    expect(() => evaluateArithmeticExpression("1.2.3")).toThrow();
    expect(() => evaluateArithmeticExpression("alert(1)")).toThrow();
  });
});
