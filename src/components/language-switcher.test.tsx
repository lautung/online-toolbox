import { describe, expect, it, vi } from "vitest";
import type { Locale } from "@/i18n/locales";

vi.mock("next/navigation", () => ({
  usePathname: () => "/tools/bmi",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

import { renderToStaticMarkup } from "react-dom/server";
import { getMessages } from "@/i18n/messages";
import {
  localePreferenceStorageKey,
  parseLocalePreference,
  readLocalePreference,
  shouldPromptLocaleSwitch,
  writeLocalePreference,
} from "@/lib/locale-preference";
import { LanguageSwitcher } from "./language-switcher";

function renderSwitcher(locale: Locale) {
  return renderToStaticMarkup(<LanguageSwitcher locale={locale} messages={getMessages(locale)} />);
}

describe("LanguageSwitcher", () => {
  it("links the Chinese page to its English counterpart at the same path", () => {
    const html = renderSwitcher("zh-CN");
    expect(html).toContain('href="/en/tools/bmi"');
    expect(html).toContain('hrefLang="en"');
    expect(html).toContain("English");
  });

  it("links the English page back to the un-prefixed Chinese path", () => {
    const html = renderSwitcher("en");
    expect(html).toContain('href="/tools/bmi"');
    expect(html).toContain('hrefLang="zh-CN"');
    expect(html).toContain("中文");
  });

  it("renders a crawlable anchor rather than a JavaScript button", () => {
    expect(renderSwitcher("zh-CN")).toMatch(/<a\b[^>]*class="top-action language-switch"/);
  });
});

describe("locale preference", () => {
  const memoryStorage = () => {
    const store = new Map<string, string>();
    return {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
    };
  };

  it("accepts only supported locales and ignores anything else", () => {
    expect(parseLocalePreference("en")).toBe("en");
    expect(parseLocalePreference("zh-CN")).toBe("zh-CN");
    expect(parseLocalePreference("fr")).toBeNull();
    expect(parseLocalePreference(null)).toBeNull();
  });

  it("persists and reads the preference under a locale-independent key", () => {
    const storage = memoryStorage();
    expect(readLocalePreference(storage)).toBeNull();

    writeLocalePreference(storage, "en");
    expect(storage.getItem(localePreferenceStorageKey)).toBe("en");
    expect(readLocalePreference(storage)).toBe("en");
  });

  it("degrades to no preference when storage throws", () => {
    const throwing = {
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

  it("prompts only when a recorded preference differs from the current locale", () => {
    expect(shouldPromptLocaleSwitch(null, "zh-CN")).toBe(false);
    expect(shouldPromptLocaleSwitch("zh-CN", "zh-CN")).toBe(false);
    expect(shouldPromptLocaleSwitch("en", "zh-CN")).toBe(true);
    expect(shouldPromptLocaleSwitch("zh-CN", "en")).toBe(true);
  });
});
