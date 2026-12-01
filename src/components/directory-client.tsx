"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { localeHref, type Locale } from "@/i18n/locales";
import { formatMessage, type Messages } from "@/i18n/messages";
import { filterTools } from "@/lib/tool-search";
import type { DirectoryToolSummary } from "@/lib/tool-summary";
import { ToolIcon } from "./icon";

function DirectoryQueryParam({ onQuery }: { onQuery: (query: string) => void }) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  useEffect(() => {
    onQuery(query);
  }, [onQuery, query]);

  return null;
}

// 分类/搜索页正文（issue #34 决策 2）：SiteHeader 取消，顶栏与侧边栏由
// 共享外壳提供，本组件只渲染目录内容。
export function DirectoryClient({
  tools,
  heading,
  description,
  locale,
  messages,
  initialQuery = "",
  syncQueryFromUrl = false,
}: {
  tools: readonly DirectoryToolSummary[];
  heading: string;
  description: string;
  locale: Locale;
  messages: Messages;
  initialQuery?: string;
  syncQueryFromUrl?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const filteredTools = useMemo(() => filterTools(tools, query), [query, tools]);
  const homePath = localeHref(locale, "/");
  const searchPath = localeHref(locale, "/search");

  return (
    <div className="directory-page">
      {syncQueryFromUrl && (
        <Suspense fallback={null}>
          <DirectoryQueryParam onQuery={setQuery} />
        </Suspense>
      )}
      <div className="directory-header">
        <nav aria-label={messages.directory.breadcrumbAriaLabel} className="directory-breadcrumb">
          <Link href={homePath}>{messages.directory.home}</Link>
          <ArrowRight aria-hidden="true" size={13} />
          <span>{heading}</span>
        </nav>
        <h1>{heading}</h1>
        <p>{description}</p>
      </div>
      <form
        action={searchPath}
        aria-label={messages.directory.searchLabel}
        className="directory-search"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <label className="visually-hidden" htmlFor="directory-query">
          {messages.directory.searchLabel}
        </label>
        <input
          autoComplete="off"
          id="directory-query"
          onChange={(event) => setQuery(event.target.value)}
          placeholder={messages.directory.searchPlaceholder}
          spellCheck={false}
          type="search"
          value={query}
        />
        <button className="primary-button" type="submit">
          <MagnifyingGlass aria-hidden="true" size={16} /> {messages.directory.searchButton}
        </button>
      </form>
      <div className="directory-toolbar">
        <h2>
          {query
            ? formatMessage(messages.directory.resultsHeading, { query })
            : messages.directory.catalogHeading}
        </h2>
        <span>{formatMessage(messages.directory.toolCount, { count: filteredTools.length })}</span>
      </div>
      {filteredTools.length > 0 ? (
        <div className="directory-grid">
          {filteredTools.map((tool) => (
            <Link
              className="directory-card"
              href={localeHref(locale, `/tools/${tool.slug}`)}
              key={tool.id}
            >
              <span
                className="icon-box"
                style={{ "--icon-color": tool.color } as React.CSSProperties}
              >
                <ToolIcon color={tool.color} icon={tool.icon} size={23} />
              </span>
              <span className="directory-card-copy">
                <strong>{tool.title}</strong>
                <span>{tool.description}</span>
                <em>{tool.categoryLabel}</em>
              </span>
              <ArrowRight aria-hidden="true" className="directory-card-arrow" size={17} />
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state-large">
          <MagnifyingGlass aria-hidden="true" size={28} />
          <strong>{messages.directory.emptyTitle}</strong>
          <span>{messages.directory.emptyBody}</span>
          <button className="secondary-button" onClick={() => setQuery("")} type="button">
            {messages.directory.clearSearch}
          </button>
        </div>
      )}
      <div className="tool-footer">
        <Link className="refresh-button" href={homePath}>
          <ArrowLeft aria-hidden="true" size={14} /> {messages.directory.backHome}
        </Link>
      </div>
    </div>
  );
}
