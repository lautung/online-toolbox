import Link from "next/link";
import type { ToolDefinition } from "@/data/types";
import { localeHref, type Locale } from "@/i18n/locales";
import { formatMessage, type Messages } from "@/i18n/messages";
import { toolView } from "@/i18n/tool-view";
import { ToolIcon } from "./icon";
import { ToolPageActions } from "./tool-page-actions";
import { ToolWorkspace } from "./tool-workspace";

// 工具页正文（issue #34 决策 3）：内联 header 取消，顶栏/侧边栏由共享
// 外壳提供；收藏按钮保留在工具页头部（标题行右侧）。
export function ToolPage({
  tool,
  relatedTools,
  locale,
  messages,
}: {
  tool: ToolDefinition;
  relatedTools: readonly ToolDefinition[];
  locale: Locale;
  messages: Messages;
}) {
  const view = toolView(tool, locale);
  const categoryPath = localeHref(locale, `/category/${tool.category}`);
  const relatedViews = relatedTools.map((related) => ({
    tool: related,
    view: toolView(related, locale),
  }));

  return (
    <div className="tool-page-main">
      <nav aria-label={messages.toolPage.breadcrumbAriaLabel} className="tool-breadcrumb">
        <Link href={localeHref(locale, "/")}>{messages.toolPage.home}</Link>
        <ToolIcon icon="arrow-right" size={13} />
        <Link href={categoryPath}>{view.categoryLabel}</Link>
        <ToolIcon icon="arrow-right" size={13} />
        <span>{view.title}</span>
      </nav>
      <section className="tool-page-heading">
        <div className="tool-page-title-row">
          <h1>{view.title}</h1>
          <ToolPageActions
            favoriteLabel={messages.toolPage.favorite}
            favoriteOff={formatMessage(messages.toolPage.favoriteOff, { title: view.title })}
            favoriteOn={formatMessage(messages.toolPage.favoriteOn, { title: view.title })}
            toolId={tool.id}
          />
        </div>
        <p>{view.description}</p>
        <div className="tool-meta-row">
          <span className="tool-meta-chip">{view.categoryLabel}</span>
          <span className="tool-meta-chip local">{messages.toolPage.localProcessing}</span>
          <span className="tool-meta-chip">
            {tool.coverage === "full"
              ? messages.toolPage.coverageFull
              : tool.coverage === "partial"
                ? messages.toolPage.coveragePartial
                : messages.toolPage.coverageCatalogOnly}
          </span>
        </div>
      </section>
      {/* 工作区仍是中文（docs/adr/0007）：消息字典用空串表示「该语言不需要
          这句」，因此这里只看文案数据、不按语言分支——新增语言只需补文案。
          说明文本与页面语言一致，故不覆盖 lang（若标成 zh-CN，读屏器会用
          中文规则念英文）。 */}
      {messages.toolPage.workspaceChineseOnly && (
        <p className="tool-language-note">{messages.toolPage.workspaceChineseOnly}</p>
      )}
      <ToolWorkspace
        category={tool.category}
        description={view.description}
        errorMessages={messages.toolError}
        executor={tool.executor}
        title={view.title}
        toolId={tool.slug}
      />
      <p className="tool-note">
        <ToolIcon icon="shield" size={16} /> {view.privacyNote} {messages.toolPage.privacyTail}
      </p>
      {relatedViews.length > 0 && (
        <section className="related-tools">
          <div className="panel-header">
            <h2>{messages.toolPage.relatedHeading}</h2>
            <Link className="refresh-button" href={categoryPath}>
              {messages.toolPage.viewCategory} <ToolIcon icon="arrow-right" size={14} />
            </Link>
          </div>
          <div className="directory-grid">
            {relatedViews.map(({ tool: related, view: relatedView }) => (
              <Link
                className="directory-card"
                href={localeHref(locale, `/tools/${related.slug}`)}
                key={related.id}
              >
                <span
                  className="icon-box"
                  style={{ "--icon-color": related.color } as React.CSSProperties}
                >
                  <ToolIcon color={related.color} icon={related.icon} size={22} />
                </span>
                <span className="directory-card-copy">
                  <strong>{relatedView.title}</strong>
                  <span>{relatedView.description}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="tool-footer">
        <Link className="refresh-button" href={localeHref(locale, "/")}>
          <ToolIcon icon="arrow-left" size={14} /> {messages.toolPage.backHome}
        </Link>
      </div>
    </div>
  );
}
