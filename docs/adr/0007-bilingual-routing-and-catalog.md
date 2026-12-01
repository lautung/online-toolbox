# ADR 0007: Bilingual zh-CN / en site on static export

## Status

Accepted. Extends ADR 0001 (App Router) and ADR 0005 (Cloudflare Pages static export).

## Context

The product is a Chinese-language toolbox with 266 catalog entries, deployed as a fully static export (`output: "export"`) served by Cloudflare Pages. Three constraints rule out the obvious i18n approaches:

- `next.config`'s `i18n` option throws when combined with `output: "export"`, and App Router never supported it.
- Static export emits no server, so there is no middleware or `proxy` to negotiate `Accept-Language` or redirect.
- The only `<html lang>` lives in the single root layout, which receives no route params — so it cannot know which language it is rendering.

Meanwhile 234 tool URLs are already indexed, and 10 hard-coded `out/*.html` paths are asserted by the chunk-isolation E2E test. Any URL reshuffle spends existing SEO and test assets.

## Decision

**Routing.** Split the app into two root layouts through route groups:

- `app/(zh)/` renders `lang="zh-CN"` at un-prefixed URLs (`/`, `/search`, `/changelog`, `/category/[slug]`, `/tools/[slug]`). Existing URLs are unchanged.
- `app/(en)/en/` renders `lang="en"` at `/en/...`, mirroring the same page set.
- `app/global-not-found.tsx` with `experimental.globalNotFound` handles URLs that match no route (a 404 composed from a route group cannot); each group keeps its own `not-found.tsx` for `notFound()` thrown inside it.
- Slugs are shared across languages (`/tools/bmi` ↔ `/en/tools/bmi`); locale-aware link building goes through one helper rather than string concatenation.

**Copy.** Catalog copy is localized inline on the record (`Localized<T>`), so a tool's Chinese and English copy sit together and the registry test can assert both are present. Shell and shared UI strings live in typed message dictionaries keyed by locale. No third-party i18n library: every client component already receives plain serializable props, and static export has no request context to bind a locale to.

**Scope of this round.** Shell, categories, catalog (`title`, `description`, `keywords`), and SEO metadata are bilingual. Tool workspace UI (20 executor groups, ~28k lines) stays Chinese; English tool pages carry a server-rendered notice stating the workspace is Chinese-only. This keeps the `{ toolId: string }` group contract — and its loader/form-label tests — untouched.

**SEO.** Each page self-canonicalizes in its own language and declares `alternates.languages` including `x-default` → Chinese. The sitemap lists both languages with `alternates.languages` on every entry. `catalog-only` tools and `/search` remain `noindex` in both languages, per ADR 0006.

**Visitor state.** Favorites and recently-used stay keyed by slug, so switching language preserves them: a tool is the same tool, language is only how it is presented.

**Changelog.** No `/en/changelog` this round; the English sidebar omits it and the sitemap excludes it.

**Terminology.** `GLOSSARY.md` gains three terms for this round (界面语言 / 默认语言 / 双语目录). The domain sections (强电与电工领域, 电气与结构工程领域) additionally gain an `_Avoid (en)_` line per term, parsed with the same `^_Avoid`-anchored mechanism the Chinese suites already use — the `_Avoid (en)_:` spelling deliberately does not match the existing `^_Avoid_:\s*(.+)$` regex, so Chinese gates keep reading exactly the terms they read today. Because English tool workspaces stay Chinese this round, the English gate covers English catalog metadata and shell copy, not workspace bodies.

## Considered options

- **Prefixing the default language too** (`/zh/tools/x`): symmetric, but moves 234 indexed URLs and rewrites the 10 asserted build paths for no user benefit.
- **`?lang=en` query parameter**: no distinct crawlable URL per language.
- **Subdomain (`en.example.com`)**: extra DNS/certificate surface for a static site.
- **`next-intl` / `next-international`**: a dependency plus a request-scoped locale context, against a build that has no request.

## Consequences

- Static page count roughly doubles (~280 → ~560 HTML files); build time roughly doubles, still well inside CI budget.
- Chinese URLs, the 10 chunk-isolation paths, and the Chinese E2E selectors are unaffected — only English coverage is additive.
- Two root layouts mean `app/layout.tsx` no longer exists; anything assuming a single global layout (including a future `global-not-found`) must be composed per group.
- The English site ships with a Chinese workspace UI until each tool group is migrated; that gap is visible by design, not hidden.
