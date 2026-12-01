"use client";

import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import { buildSearchHref, isSearchShortcut, searchPath } from "@/lib/shell-navigation";

// 静态回退表单：静态渲染时（/、/category/*、/tools/*）useSearchParams
// 触发的 CSR 裁剪只到这个 Suspense 边界，初始 HTML 里保留可提交的
// 搜索框（同旧 SiteHeader 的纯 form），水合后换成交互版。
export function TopbarSearchFallback({ messages, locale }: { messages: Messages; locale: Locale }) {
  return (
    <form
      action={searchPath(locale)}
      aria-label={messages.search.formAriaLabel}
      className="search-bar"
      role="search"
    >
      <MagnifyingGlass aria-hidden="true" size={19} />
      <input
        aria-label={messages.search.inputAriaLabel}
        autoComplete="off"
        name="q"
        placeholder={messages.search.placeholder}
        spellCheck={false}
        type="search"
      />
      <kbd className="search-shortcut">Ctrl K</kbd>
    </form>
  );
}

// 全站搜索框（issue #34 决策 3）：Ctrl/Cmd+K 聚焦，Esc 清空，
// 提交跳 /search?q=；搜索页回显当前 q。
export function TopbarSearch({ messages, locale }: { messages: Messages; locale: Locale }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setValue(query), 0);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isSearchShortcut(event)) {
        event.preventDefault();
        event.stopPropagation();
        inputRef.current?.focus();
        return;
      }
      if (event.key === "Escape" && document.activeElement === inputRef.current) {
        setValue("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const href = buildSearchHref(value, locale);
    if (href) router.push(href);
  };

  return (
    <form
      action={searchPath(locale)}
      aria-label={messages.search.formAriaLabel}
      className="search-bar"
      onSubmit={submitSearch}
      role="search"
    >
      <MagnifyingGlass aria-hidden="true" size={19} />
      <input
        aria-keyshortcuts="Control+K Meta+K"
        aria-label={messages.search.inputAriaLabel}
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
        placeholder={messages.search.placeholder}
        ref={inputRef}
        spellCheck={false}
        type="search"
        value={value}
      />
      <kbd className="search-shortcut">Ctrl K</kbd>
      {value && (
        <button
          aria-label={messages.search.clearLabel}
          className="search-clear"
          onClick={() => setValue("")}
          type="button"
        >
          <X aria-hidden="true" size={14} />
        </button>
      )}
    </form>
  );
}
