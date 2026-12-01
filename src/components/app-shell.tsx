"use client";

import { List, Moon, Sun, Toolbox } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { localeHref, splitLocalePath, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import type { ShellData } from "@/lib/shell-data";
import { SidebarNav } from "./sidebar-nav";
import { LanguageSwitcher, LanguageSwitcherFallback } from "./language-switcher";
import { useTheme } from "./theme-provider";
import { TopbarSearch, TopbarSearchFallback } from "./topbar-search";

interface AppShellProps {
  children: React.ReactNode;
  shell: ShellData;
  messages: Messages;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// 全站共享外壳（issue #34 决策 2/3/6）：顶栏三件套（品牌 + 全站搜索框 +
// 主题按钮）+ 持久侧边栏 + 内容区。children 由服务端 layout 传入，页面
// 内容保持服务端渲染（ADR-0001）；客户端状态只限主题按钮、收藏计数、
// 抽屉开关与搜索框。
export function AppShell({ children, shell, messages }: AppShellProps) {
  const pathname = usePathname();
  const locale: Locale = shell.locale;
  // 路由高亮一律用「无语言前缀」的站内路径判断：语言只是地址前缀，
  // 分类页与工具页在两种语言下是同一个站点路径（docs/adr/0007）。
  const { path: sitePath } = splitLocalePath(pathname);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const drawerOpen = openForPath === pathname;
  const { darkMode, toggleTheme } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  // 唯一的关闭路径：收起抽屉并把焦点还给触发按钮，避免焦点遗留在已隐藏的
  // 侧栏（或 backdrop 背后）里。Esc、backdrop 点击与侧栏自身的关闭按钮都走这里。
  const closeDrawer = useCallback(() => {
    setOpenForPath(null);
    menuButtonRef.current?.focus();
  }, []);

  // ≤900px 抽屉：ESC 关闭、焦点移入抽屉、Tab 在抽屉内循环（issue #34 决策 6）。
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const sidebar = sidebarRef.current;
    const focusables = () =>
      Array.from(sidebar?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []);

    // 抽屉从 visibility:hidden 过渡到可见后才可聚焦。样式重算可能晚于单个
    // rAF 回调（此时 focus() 会静默失败），所以按帧重试到元素真正可见为止。
    let frame = 0;
    let attempts = 0;
    const focusFirstWhenVisible = () => {
      const first = focusables()[0];
      if (!first) return;
      if (getComputedStyle(first).visibility === "visible") {
        first.focus();
        return;
      }
      if (attempts >= 10) return;
      attempts += 1;
      frame = window.requestAnimationFrame(focusFirstWhenVisible);
    };
    if (typeof window !== "undefined") {
      frame = window.requestAnimationFrame(focusFirstWhenVisible);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !sidebar?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !sidebar?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {messages.shell.skipToContent}
      </a>
      <header className="topbar">
        <div className="topbar-brand-area">
          <button
            aria-controls="sidebar-nav"
            aria-expanded={drawerOpen}
            aria-label={messages.shell.openMenu}
            className="topbar-menu-button"
            onClick={() => setOpenForPath(pathname)}
            ref={menuButtonRef}
            type="button"
          >
            <List aria-hidden="true" size={20} />
          </button>
          <Link
            aria-label={messages.shell.brand}
            className="brand-area"
            href={localeHref(locale, "/")}
          >
            <span className="brand-mark">
              <Toolbox aria-hidden="true" size={21} weight="duotone" />
            </span>
            <span className="brand-name">{messages.shell.brand}</span>
          </Link>
        </div>
        <Suspense fallback={<TopbarSearchFallback locale={locale} messages={messages} />}>
          <TopbarSearch locale={locale} messages={messages} />
        </Suspense>
        <div className="top-actions">
          {/* 切换器要读当前查询串才能把它带到目标语言；useSearchParams 在静态
              导出下必须待在 Suspense 边界内。回退是一枚不带查询串的普通链接，
              覆盖静态 HTML 与首帧。 */}
          <Suspense fallback={<LanguageSwitcherFallback locale={locale} messages={messages} />}>
            <LanguageSwitcher locale={locale} messages={messages} />
          </Suspense>
          <button
            aria-label={messages.shell.themeToggle}
            className="top-action"
            onClick={toggleTheme}
            type="button"
          >
            {darkMode ? (
              <Moon aria-hidden="true" size={18} />
            ) : (
              <Sun aria-hidden="true" size={18} />
            )}{" "}
            <span>{messages.shell.themeLabel}</span>
          </button>
        </div>
      </header>
      <div className="workspace">
        {drawerOpen && (
          <div aria-hidden="true" className="sidebar-backdrop" onClick={closeDrawer} />
        )}
        <SidebarNav
          messages={messages}
          navRef={sidebarRef}
          onClose={closeDrawer}
          open={drawerOpen}
          pathname={sitePath}
          shell={shell}
        />
        <main
          aria-hidden={drawerOpen || undefined}
          className="main-content"
          id="main-content"
          inert={drawerOpen}
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
