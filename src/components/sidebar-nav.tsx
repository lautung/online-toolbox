"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useSyncExternalStore } from "react";
import { CaretLeft, Clock, Star, Tag } from "@phosphor-icons/react";
import { hasChangelog, localeHref, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";
import { activeCategoryFor, parseHomeViewParam, type HomeView } from "@/lib/shell-navigation";
import type { ShellData } from "@/lib/shell-data";
import { countValidIds, visitorStore } from "@/lib/visitor-state";
import { ToolIcon } from "./icon";

// 收藏计数是设备本地状态（GLOSSARY.md：收藏）：直接订阅访客状态模块，
// 并按 shell.toolCategoryBySlug 过滤失效 ID，避免计数与收藏列表漂移。
function FavoriteCount({
  toolCategoryBySlug,
}: {
  toolCategoryBySlug: Readonly<Record<string, string>>;
}) {
  const { favoriteIds } = useSyncExternalStore(
    visitorStore.subscribe,
    visitorStore.getSnapshot,
    visitorStore.getServerSnapshot
  );
  return <span className="sidebar-count">{countValidIds(favoriteIds, toolCategoryBySlug)}</span>;
}

function SidebarPersonalLinksList({
  activeView,
  locale,
  messages,
  onClose,
  toolCategoryBySlug,
}: {
  activeView: HomeView;
  locale: Locale;
  messages: Messages;
  onClose: () => void;
  toolCategoryBySlug: Readonly<Record<string, string>>;
}) {
  const favActive = activeView === "favorites";
  const recentActive = activeView === "recent";
  const homePath = localeHref(locale, "/");

  return (
    <>
      <Link
        aria-current={favActive ? "page" : undefined}
        className={`sidebar-item ${favActive ? "is-active" : ""}`}
        href={`${homePath}?view=favorites`}
        onClick={onClose}
      >
        <Star aria-hidden="true" size={19} weight={favActive ? "fill" : "regular"} />
        <span>{messages.sidebar.favorites}</span>
        <FavoriteCount toolCategoryBySlug={toolCategoryBySlug} />
      </Link>
      <Link
        aria-current={recentActive ? "page" : undefined}
        className={`sidebar-item ${recentActive ? "is-active" : ""}`}
        href={`${homePath}?view=recent`}
        onClick={onClose}
      >
        <Clock aria-hidden="true" size={19} weight={recentActive ? "fill" : "regular"} />
        <span>{messages.sidebar.recent}</span>
      </Link>
    </>
  );
}

function SidebarPersonalLinks({
  locale,
  pathname,
  messages,
  onClose,
  toolCategoryBySlug,
}: {
  locale: Locale;
  pathname: string;
  messages: Messages;
  onClose: () => void;
  toolCategoryBySlug: Readonly<Record<string, string>>;
}) {
  const searchParams = useSearchParams();
  const activeView: HomeView =
    pathname === "/" ? parseHomeViewParam(searchParams.get("view")) : "all";
  return (
    <SidebarPersonalLinksList
      activeView={activeView}
      locale={locale}
      messages={messages}
      onClose={onClose}
      toolCategoryBySlug={toolCategoryBySlug}
    />
  );
}

interface SidebarNavProps {
  shell: ShellData;
  messages: Messages;
  pathname: string;
  open: boolean;
  onClose: () => void;
  navRef?: React.Ref<HTMLElement>;
}

// 全站持久侧边栏（issue #34 决策 4）：分类导航（13 个分类 + 计数）链接
// 到 /category/[slug]，分隔线下方"我的收藏/最近使用"跳 /?view=…。
// 高亮用无前缀站内路径：分类页高亮当前分类，工具页按所属分类高亮；
// 个人视图高亮通过独立的 Suspense 子组件读取 ?view=，避免触发全站 CSR 裁剪。
export function SidebarNav({ shell, messages, pathname, open, onClose, navRef }: SidebarNavProps) {
  const locale = shell.locale;
  const activeCategory = activeCategoryFor(pathname, shell.toolCategoryBySlug);
  const changelogActive = pathname === "/changelog";
  // 英文站这一期不提供更新日志（docs/adr/0007），因此不渲染入口。
  // 更新日志目前只有中文页（docs/adr/0007）；入口是否出现取决于该页面在
  // 当前语言下**是否存在**，而不是「文案有没有翻」。
  const showChangelog = hasChangelog(locale);

  return (
    <aside className={`sidebar ${open ? "is-open" : ""}`} id="sidebar-nav" ref={navRef}>
      <nav aria-label={messages.sidebar.navAriaLabel} className="sidebar-nav">
        <span className="nav-eyebrow">{messages.sidebar.eyebrow}</span>
        {shell.sidebarCategories.map((category) => {
          const active = category.id === activeCategory;
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={`sidebar-item ${active ? "is-active" : ""}`}
              href={localeHref(locale, `/category/${category.id}`)}
              key={category.id}
              onClick={onClose}
            >
              <ToolIcon icon={category.icon} size={19} weight={active ? "fill" : "regular"} />
              <span>{category.label}</span>
              <span className="sidebar-count">{category.count}</span>
            </Link>
          );
        })}
        <div className="sidebar-separator" />
        <Suspense
          fallback={
            <SidebarPersonalLinksList
              activeView="all"
              locale={locale}
              messages={messages}
              onClose={onClose}
              toolCategoryBySlug={shell.toolCategoryBySlug}
            />
          }
        >
          <SidebarPersonalLinks
            locale={locale}
            messages={messages}
            onClose={onClose}
            pathname={pathname}
            toolCategoryBySlug={shell.toolCategoryBySlug}
          />
        </Suspense>
      </nav>
      <div className="sidebar-footer">
        {showChangelog && (
          <Link
            aria-current={changelogActive ? "page" : undefined}
            className={`sidebar-version ${changelogActive ? "is-active" : ""}`}
            href={localeHref(locale, "/changelog")}
            onClick={onClose}
          >
            <Tag aria-hidden="true" size={17} weight={changelogActive ? "fill" : "regular"} />
            <span>{messages.sidebar.changelog}</span>
            <span className="sidebar-version-tag">v{shell.version}</span>
          </Link>
        )}
        <button
          aria-label={messages.sidebar.collapseAriaLabel}
          className="sidebar-collapse"
          onClick={onClose}
          type="button"
        >
          <CaretLeft aria-hidden="true" size={16} />
          <span>{messages.sidebar.collapseLabel}</span>
        </button>
      </div>
    </aside>
  );
}
