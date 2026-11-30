# ADR 0006: catalog-only 占位页与站内搜索页 noindex，并移出站点地图

## Status

Accepted (issue #81, parent #78).

## Context

`ToolDefinition.coverage` 为 `catalog-only` 的工具页没有真实执行器，只有目录信息；站内 `/search` 是依赖查询参数的动态视图。把它们全部写入站点地图并允许索引会形成薄内容，稀释具备真实执行能力的工具页的索引质量。

## Decision

- 所有 `catalog-only` 工具页与 `/search` 在元数据中输出 `robots: { index: false, follow: true }`（见 `src/lib/seo-policy.ts`）。
- `app/sitemap.ts` 仅收录首页、更新日志、分类页以及 `full` / `partial` 工具页。
- 页面仍可访问，站内导航与链接继续工作（`follow: true`）。

## Consequences

- 搜索引擎只索引具备真实执行能力的工具页。
- 恢复索引条件：工具接入真实执行器、`coverage` 升级为 `partial` 或 `full` 后，元数据与站点地图自动恢复收录，无需额外修改。
- `/search` 不恢复索引，除非提供不依赖查询参数的稳定内容。
