"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  CaretDown,
  Check,
  Fire,
  MagnifyingGlass,
  Plus,
  ShieldCheck,
  Shuffle,
  Star,
} from "@phosphor-icons/react";
import { localeHref, type Locale } from "@/i18n/locales";
import { formatMessage, type Messages } from "@/i18n/messages";
import type { HomeToolSummary } from "@/lib/tool-summary";
import {
  hasPopularityData,
  popularityStore,
  refreshPopularity,
  sortToolsByPopularity,
} from "@/lib/popular-tools";
import type { PopularityIndex } from "@/lib/popular-tools";
import { parseHomeViewParam, type HomeView } from "@/lib/shell-navigation";
import { resolveOrderedTools, visitorStore } from "@/lib/visitor-state";
import { LocaleHint } from "./locale-hint";
import { ToolIcon } from "./icon";

// 首页 ?view= 读取（issue #34）：收拢在独立 Suspense 子组件内，避免静态渲染时 CSR 裁剪波及首页正文。
function HomeViewParam({ onView }: { onView: (view: HomeView) => void }) {
  const searchParams = useSearchParams();
  const view = parseHomeViewParam(searchParams.get("view"));

  useEffect(() => {
    onView(view);
  }, [onView, view]);

  return null;
}

function IconBox({
  icon,
  color,
  size = 22,
}: Pick<HomeToolSummary, "icon" | "color"> & { size?: number }) {
  return (
    <span className="icon-box" style={{ "--icon-color": color } as React.CSSProperties}>
      <ToolIcon color={color} icon={icon} size={size} />
    </span>
  );
}

function ToolCard({
  tool,
  isFavorite,
  messages,
  locale,
  onToggleFavorite,
  onOpen,
  compact = false,
}: {
  tool: HomeToolSummary;
  isFavorite: boolean;
  messages: Messages;
  locale: Locale;
  onToggleFavorite: (id: string) => void;
  onOpen: (tool: HomeToolSummary) => void;
  compact?: boolean;
}) {
  return (
    <article className={`tool-card ${compact ? "tool-card-compact" : ""}`}>
      <Link
        className="tool-card-link"
        href={localeHref(locale, `/tools/${tool.slug}`)}
        onClick={() => onOpen(tool)}
      >
        <IconBox color={tool.color} icon={tool.icon} size={compact ? 21 : 23} />
        <span className="tool-card-title">{tool.shortTitle}</span>
      </Link>
      {compact && (
        <button
          aria-label={
            isFavorite
              ? formatMessage(messages.home.favoriteToggleOn, { title: tool.title })
              : formatMessage(messages.home.favoriteToggleOff, { title: tool.title })
          }
          aria-pressed={isFavorite}
          className={`favorite-toggle ${isFavorite ? "is-favorite" : ""}`}
          onClick={() => onToggleFavorite(tool.id)}
          type="button"
        >
          <Star aria-hidden="true" size={16} weight={isFavorite ? "fill" : "regular"} />
        </button>
      )}
    </article>
  );
}

// 首页正文（issue #34 决策 3/4）：顶栏与侧边栏由共享外壳提供；分类点击
// 改为跳转分类页（侧边栏承担分类导航），首页不再有筛选逻辑；收藏/最近
// 使用视图由 /?view= 参数驱动（HomeViewParam 客户端读取）。
export function HomeClient({
  tools: toolItems,
  popularity,
  locale,
  messages,
}: {
  tools: readonly HomeToolSummary[];
  popularity?: PopularityIndex | null;
  locale: Locale;
  messages: Messages;
}) {
  const [viewMode, setViewMode] = useState<HomeView>("all");
  const { favoriteIds, recentIds } = useSyncExternalStore(
    visitorStore.subscribe,
    visitorStore.getSnapshot,
    visitorStore.getServerSnapshot
  );
  const livePopularity = useSyncExternalStore(
    popularityStore.subscribe,
    popularityStore.getSnapshot,
    popularityStore.getServerSnapshot
  );
  const effectivePopularity = popularity !== undefined ? popularity : livePopularity;
  const [manageFavorites, setManageFavorites] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState("");
  const [recommendationOffset, setRecommendationOffset] = useState(0);

  useEffect(() => {
    if (popularity !== undefined) return undefined;
    const controller = new AbortController();
    void refreshPopularity(popularityStore, { signal: controller.signal });
    return () => controller.abort();
  }, [popularity]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toolById = useMemo(() => new Map(toolItems.map((tool) => [tool.id, tool])), [toolItems]);
  const favoriteTools = useMemo(
    () => resolveOrderedTools(favoriteIds, toolById),
    [favoriteIds, toolById]
  );
  const filteredTools = useMemo(() => {
    if (viewMode === "favorites") return favoriteTools;
    if (viewMode === "recent") return resolveOrderedTools(recentIds, toolById);
    return sortToolsByPopularity(toolItems, effectivePopularity);
  }, [effectivePopularity, favoriteTools, recentIds, toolById, toolItems, viewMode]);
  const recommendationTools = ["image-convert", "base64", "calculator", "regex", "bmi"]
    .map((id) => toolById.get(id))
    .filter((tool): tool is HomeToolSummary => Boolean(tool));
  const rotatedRecommendations = recommendationTools.map(
    (_, index) => recommendationTools[(index + recommendationOffset) % recommendationTools.length]
  );
  const visibleTools = showAll || viewMode !== "all" ? filteredTools : filteredTools.slice(0, 8);
  const activeLabel =
    viewMode === "favorites"
      ? messages.home.favoritesHeading
      : viewMode === "recent"
        ? messages.sidebar.recent
        : messages.home.allToolsLabel;
  // 热门工具标注（见 GLOSSARY.md）：仅在有热度数据时显示，否则排序已退化为目录序。
  const showPopularityHint = hasPopularityData(effectivePopularity) && viewMode === "all";
  const homePath = localeHref(locale, "/");

  const showToast = (message: string) => setToast(message);
  const openTool = (tool: HomeToolSummary) => {
    visitorStore.recordRecent(tool.id);
  };
  const toggleFavorite = (id: string) => {
    const tool = toolById.get(id);
    const title = tool?.title ?? "";
    const nowFavorite = visitorStore.toggleFavorite(id);
    showToast(
      nowFavorite
        ? formatMessage(messages.home.favoriteAddedToast, { title })
        : formatMessage(messages.home.favoriteRemovedToast, { title })
    );
  };

  return (
    <>
      <Suspense fallback={null}>
        <HomeViewParam onView={setViewMode} />
      </Suspense>

      <LocaleHint locale={locale} messages={messages} />

      <h1 className="visually-hidden">{messages.home.hiddenHeading}</h1>

      <section aria-labelledby="favorites-heading" className="favorites-section">
        <div className="section-heading">
          <h2 id="favorites-heading">{messages.home.favoritesHeading}</h2>
          <button
            className={`text-button ${manageFavorites ? "is-active" : ""}`}
            onClick={() => setManageFavorites((value) => !value)}
            type="button"
          >
            {manageFavorites ? messages.home.done : messages.home.manage}
          </button>
        </div>
        <div className="favorite-grid">
          {favoriteTools.map((tool) => (
            <ToolCard
              compact
              isFavorite={favoriteIds.includes(tool.id)}
              key={tool.id}
              locale={locale}
              messages={messages}
              onOpen={openTool}
              onToggleFavorite={toggleFavorite}
              tool={tool}
            />
          ))}
          {favoriteTools.length < 9 && (
            <button
              className="tool-card add-favorite"
              onClick={() => showToast(messages.home.addFavoriteHint)}
              type="button"
            >
              <Plus aria-hidden="true" size={23} />
              <span className="tool-card-title">{messages.home.addFavorite}</span>
            </button>
          )}
        </div>
        {manageFavorites && (
          <p className="helper-note">
            <Star aria-hidden="true" size={14} weight="fill" /> {messages.home.manageHint}
          </p>
        )}
      </section>

      <div className="content-grid">
        <section aria-labelledby="tools-heading" className="tools-panel">
          <div className="panel-header">
            <h2 id="tools-heading">{activeLabel}</h2>
            <div className="panel-header-meta">
              {showPopularityHint && (
                <span className="popularity-hint">
                  <Fire aria-hidden="true" size={12} weight="fill" /> {messages.home.popularityHint}
                </span>
              )}
              <span className="result-count">
                {formatMessage(messages.home.toolCount, { count: filteredTools.length })}
              </span>
            </div>
          </div>
          {visibleTools.length > 0 ? (
            <div className="tool-list">
              {visibleTools.map((tool) => {
                const isFavorite = favoriteIds.includes(tool.id);
                return (
                  <div className="tool-row" key={tool.id}>
                    <Link
                      className="tool-row-main"
                      href={localeHref(locale, `/tools/${tool.slug}`)}
                      onClick={() => openTool(tool)}
                    >
                      <IconBox color={tool.color} icon={tool.icon} size={22} />
                      <span className="tool-row-copy">
                        <strong>{tool.title}</strong>
                        <span>{tool.description}</span>
                      </span>
                      <span className="tool-row-category">{tool.categoryLabel}</span>
                      <span className="tool-row-open">
                        {messages.home.open}{" "}
                        <ArrowRight aria-hidden="true" size={15} weight="bold" />
                      </span>
                    </Link>
                    <button
                      aria-label={
                        isFavorite
                          ? formatMessage(messages.home.favoriteToggleOn, { title: tool.title })
                          : formatMessage(messages.home.favoriteToggleOff, { title: tool.title })
                      }
                      aria-pressed={isFavorite}
                      className={`favorite-toggle tool-row-favorite ${isFavorite ? "is-favorite" : ""}`}
                      onClick={() => toggleFavorite(tool.id)}
                      type="button"
                    >
                      <Star aria-hidden="true" size={16} weight={isFavorite ? "fill" : "regular"} />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <MagnifyingGlass aria-hidden="true" size={28} />
              <strong>
                {viewMode === "favorites"
                  ? messages.home.emptyFavoritesTitle
                  : messages.home.emptyRecentTitle}
              </strong>
              <span>
                {viewMode === "favorites"
                  ? messages.home.emptyFavoritesBody
                  : messages.home.emptyRecentBody}
              </span>
              <Link href={homePath}>{messages.home.browseAll}</Link>
            </div>
          )}
          {viewMode === "all" && filteredTools.length > 8 && (
            <button
              className="show-all-button"
              onClick={() => setShowAll((value) => !value)}
              type="button"
            >
              {showAll
                ? messages.home.collapseTools
                : formatMessage(messages.home.viewAllTools, { count: toolItems.length })}{" "}
              <CaretDown aria-hidden="true" className={showAll ? "rotate-180" : ""} size={16} />
            </button>
          )}
        </section>

        <aside aria-labelledby="recommend-heading" className="recommend-panel">
          <div className="panel-header">
            <h2 id="recommend-heading">{messages.home.recommendationsHeading}</h2>
            <button
              className="refresh-button"
              onClick={() =>
                setRecommendationOffset((value) => (value + 1) % recommendationTools.length)
              }
              type="button"
            >
              <Shuffle aria-hidden="true" size={14} /> {messages.home.shuffle}
            </button>
          </div>
          <div className="recommend-list">
            {rotatedRecommendations.map((tool) => (
              <Link
                className="recommend-item"
                href={localeHref(locale, `/tools/${tool.slug}`)}
                key={tool.id}
                onClick={() => openTool(tool)}
              >
                <IconBox color={tool.color} icon={tool.icon} size={21} />
                <span className="recommend-copy">
                  <strong>{tool.title}</strong>
                  <span>{tool.description}</span>
                  <em>{tool.categoryLabel}</em>
                </span>
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            ))}
          </div>
        </aside>
      </div>

      <section aria-labelledby="new-heading" className="new-section">
        <div className="panel-header">
          <h2 id="new-heading">{messages.home.featuredHeading}</h2>
          <Link className="refresh-button" href={localeHref(locale, "/search")}>
            {messages.home.viewDirectory} <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <div className="new-grid">
          {["time-calc", "pdf-split", "regex", "image-convert"].map((id) => {
            const tool = toolById.get(id);
            return tool ? (
              <Link
                className="new-card"
                href={localeHref(locale, `/tools/${tool.slug}`)}
                key={tool.id}
                onClick={() => openTool(tool)}
              >
                <IconBox color={tool.color} icon={tool.icon} size={22} />
                <span>
                  <strong>{tool.title}</strong>
                  <em>{tool.description}</em>
                </span>
              </Link>
            ) : null;
          })}
        </div>
      </section>
      <footer className="footer-note">
        <ShieldCheck aria-hidden="true" size={15} /> {messages.home.footerNote}
      </footer>
      {toast && (
        <div className="toast" role="status">
          <Check aria-hidden="true" size={16} weight="bold" /> {toast}
        </div>
      )}
    </>
  );
}
