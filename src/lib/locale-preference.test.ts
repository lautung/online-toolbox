import { describe, expect, it } from "vitest";
import {
  isLocaleHintDismissed,
  localeHintDismissedStorageKey,
  localePreferenceStorageKey,
  markLocaleHintDismissed,
  parseLocalePreference,
  readLocalePreference,
  shouldPromptLocaleSwitch,
  writeLocalePreference,
  type StorageLike,
} from "./locale-preference";

// 偏好存储 seam（docs/adr/0007、Q7）：键名与语言无关，读写与非法值都在
// 纯模块层验证；组件测试只关心渲染。
function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  const storage: StorageLike & { keys: () => string[] } = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => void map.set(key, value),
    keys: () => [...map.keys()],
  };
  return { map, storage };
}

describe("locale preference storage", () => {
  it("accepts only supported locales and ignores anything else", () => {
    expect(parseLocalePreference("en")).toBe("en");
    expect(parseLocalePreference("zh-CN")).toBe("zh-CN");
    expect(parseLocalePreference("fr")).toBeNull();
    expect(parseLocalePreference("EN")).toBeNull();
    expect(parseLocalePreference("")).toBeNull();
    expect(parseLocalePreference(null)).toBeNull();
  });

  it("starts with no preference and round-trips a written one", () => {
    const { storage } = memoryStorage();
    expect(readLocalePreference(storage)).toBeNull();

    writeLocalePreference(storage, "en");
    expect(readLocalePreference(storage)).toBe("en");
  });

  it("uses one locale-independent key no matter which language is chosen", () => {
    const { storage } = memoryStorage();

    writeLocalePreference(storage, "en");
    writeLocalePreference(storage, "zh-CN");

    expect(storage.keys()).toEqual([localePreferenceStorageKey]);
    expect(readLocalePreference(storage)).toBe("zh-CN");
  });

  it("treats a stored value outside the supported locales as unrecorded", () => {
    const { storage } = memoryStorage({ [localePreferenceStorageKey]: "fr" });

    expect(readLocalePreference(storage)).toBeNull();
  });

  it("degrades silently when storage throws on read or write", () => {
    const throwing: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };

    expect(readLocalePreference(throwing)).toBeNull();
    expect(() => writeLocalePreference(throwing, "en")).not.toThrow();
  });

  it("treats missing storage as unrecorded and a no-op write", () => {
    expect(readLocalePreference(null)).toBeNull();
    expect(() => writeLocalePreference(null, "en")).not.toThrow();
  });

  it("prompts only when a recorded preference differs from the current locale", () => {
    expect(shouldPromptLocaleSwitch(null, "zh-CN")).toBe(false);
    expect(shouldPromptLocaleSwitch("zh-CN", "zh-CN")).toBe(false);
    expect(shouldPromptLocaleSwitch("en", "zh-CN")).toBe(true);
    expect(shouldPromptLocaleSwitch("zh-CN", "en")).toBe(true);
  });
});

// 规格（#93 用户故事 24）：关闭提示条后「不再打扰本次浏览」。组件 state 只活到
// 下一次导航，因此关闭状态必须落在浏览会话级存储里，而不是内存里。
describe("locale hint dismissal", () => {
  it("remembers a dismissal for the rest of the session", () => {
    const { storage } = memoryStorage();
    expect(isLocaleHintDismissed(storage)).toBe(false);

    markLocaleHintDismissed(storage);
    expect(isLocaleHintDismissed(storage)).toBe(true);
    expect(storage.keys()).toEqual([localeHintDismissedStorageKey]);
  });

  it("keeps the dismissal key separate from the language preference", () => {
    const { storage } = memoryStorage();

    writeLocalePreference(storage, "en");
    markLocaleHintDismissed(storage);

    expect(storage.keys().sort()).toEqual(
      [localeHintDismissedStorageKey, localePreferenceStorageKey].sort()
    );
    expect(readLocalePreference(storage)).toBe("en");
  });

  it("degrades silently when storage throws", () => {
    const throwing: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };

    expect(isLocaleHintDismissed(throwing)).toBe(false);
    expect(() => markLocaleHintDismissed(throwing)).not.toThrow();
  });

  it("treats missing storage as not dismissed", () => {
    expect(isLocaleHintDismissed(null)).toBe(false);
    expect(() => markLocaleHintDismissed(null)).not.toThrow();
  });
});
