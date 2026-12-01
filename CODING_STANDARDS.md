# Coding Standards

Judgement-call engineering standards for Online Toolbox. Apply every applicable rule below during code review and when authoring new modules or tests; skip checks that `tsc`, `eslint`, or `vitest` already enforce mechanically.

## Formatting

- `.prettierrc` is the single source of truth for formatting (2-space indent, double quotes, `printWidth` 100), and the `prettier` devDependency is pinned exactly because `format:check` is a gate; to upgrade it, bump the version in `package.json`, run `npm install` (refreshes both the lockfile and `node_modules` — `--package-lock-only` skips the latter), then run `npm run check` across the repository. Never hand-tune whitespace against it; run `npm run format` on files you changed.
- `npm run check` starts with `npm run format:check` and CI's `verify` job runs it too, so an unformatted file fails the build. Do not add paths to `.prettierignore` to dodge the gate; extend it only for generated or vendored files.
- The pre-commit hook runs `npm run check:code` (everything except `format:check`) because `format:check` scans the whole tree, including unrelated in-progress files, and lint-staged has already formatted what is staged. `typecheck`, `lint`, `lint:boundaries`, and `test` still scan the whole tree too, so a stray draft with an error there still blocks commits — park it with `git stash push -u --keep-index` or move it to a worktree on another branch.

## Privacy & Visible Degradation

- Keep all catalog tools (totals asserted in `src/lib/tool-registry.test.ts`) browser-local: process user text and files strictly in client memory, Web APIs, or WASM, and keep user inputs out of server requests, logs, and URL query strings.
- Surface browser capability limits, parse errors, and tool storage write failures visibly in the UI via `<ToolError>` (`src/components/tools/shared.tsx`) with a recoverable path. Replace silent `catch {}` blocks with explicit error states wherever user workspace data (for example local notes) can be lost.
- Keep anonymous usage events (`/api/stats/events` and `src/lib/stats-store.ts`, see `docs/adr/0002-cloudflare-worker-popular-tools.md` & `docs/adr/0004-merge-stats-into-main-worker.md`) strictly limited to `{ slug, timestamp }`; never extend event payloads with device, query, or user data.

## Client State & React 19 Hydration

- Back `localStorage` and cross-tab synchronized client state with `useSyncExternalStore` using a stable constant `getServerSnapshot` (see `src/lib/visitor-state.ts`).
- Persist storage updates inside event handlers or store mutators rather than calling `setState` inside effects or deferring initial storage hydration via `setTimeout(..., 0)`.

## Tool Modules & Shared Seams

- Separate pure parsing, encoding, formatting, and validation in `src/lib/` from interactive React state in `src/components/tools/`.
- Reuse existing workspace primitives instead of reimplementing them locally:
  - UI & Blob lifecycle: `useObjectUrl`, `downloadBlob`, `loadImage`, `ToolIntro`, `ToolSurface`, `ToolError`, `ToolSuccess`, `CopyButton`, `DownloadButton`, `FilePicker` in `src/components/tools/shared.tsx`.
  - Formatting & safe error strings: `escapeXml`, `formatBytes`, `errorMessage` in `src/lib/format.ts`.
  - Audio PCM/WAV codecs: `src/lib/audio-pcm.ts`.
  - Electrician enums, input parsing, and rounding: `parseField`, `roundTo`, `SQRT3` in `src/lib/electrician/common.ts`.
- Give every active tool group component uniform `{ toolId: string }` props and register it once in `src/data/executor-manifest.ts` so `ToolWorkspace` (`src/components/tool-workspace.tsx`) stays exhaustive without type assertions.
- Pass only serializable primitives, icon keys, and executor string identifiers across the Server/Client boundary from `src/data/tools.ts` and `src/lib/shell-data.ts`.

## Architecture & Visual Discipline

- Preserve the blue, white, and slate visual system for the shared shell and core UI, using each category's configured accent color in `src/data/categories.ts`, layout composition, responsive behavior, and Phosphor icon family (`@phosphor-icons/react`).

## Bundle & Navigation Discipline

- Persistent shell components (`app-shell.tsx`, `sidebar-nav.tsx`, `topbar-search.tsx`), `directory-client.tsx`, `home-client.tsx`, and light client helpers (`visitor-state.ts`, `tool-search.ts`, `shell-navigation.ts`) stay catalog-free so category, search, and tool pages never pull `src/data/expanded-tool-seeds.ts` into their client JS bundle. `eslint.config.mjs` enforces the import fence; keep server-assembled `ShellData` (`src/lib/shell-data.ts`) and trimmed tool summaries (`toHomeSummaries` / `toDirectorySummaries` in `src/lib/tool-summary.ts`, assembled in the server pages) as the boundary.

## Testing & Browser Verification

- Write behavior tests against public module seams (`ToolRegistry`, `visitor-state`, `popular-tools`, `shell-navigation`, `tool-search`, and pure parsers/codecs).
- Inject in-memory adapters (`StorageLike`, `fetchImpl`, in-memory D1/KV fakes) to verify contracts cleanly; avoid regex-scraping source files or duplicating implementation constants in tests.
- Cover bounds, parameter clamping, malformed inputs, and bidirectional codecs/round-trips.
- Automated browser profiles can retain `localStorage` across runs: verify clean first-visit empty-state invariants in unit tests with a fresh `StorageLike` store, and run `npm run test:e2e` (plus targeted desktop/mobile checks when UI changes).

## Domain Terminology

- Use the canonical Chinese product vocabulary defined in `GLOSSARY.md` across UI copy, specs, issues, and test descriptions (for example, distinguish `本地处理`, `服务端处理`, and `服务端渲染`, and keep `收藏`, `最近使用`, and `热门工具` distinct).
- Each term's `_Avoid_` line is a hard gate, not a style note: the vocabulary unit tests and the electrician/electrical E2E suites parse `GLOSSARY.md` at runtime and fail when a page renders an avoided term.
- English copy uses the `_Avoid (en)_` line of the same term and is gated the same way. When no English line exists for a concept you need to name, add one before shipping the copy (see `docs/adr/0007-bilingual-routing-and-catalog.md`).
- Keep `GLOSSARY.md` strictly product-domain terminology; record architectural and implementation decisions in `docs/adr/`.

## Bilingual Copy (zh-CN / en)

- The site ships two **interface languages** (`src/i18n/locales.ts`). Chinese is the **default language** and stays un-prefixed; every other language is mounted under its prefix (`/en/...`). See `docs/adr/0007-bilingual-routing-and-catalog.md`.
- Never branch on language at a call site. Build internal links with `localeHref(locale, path)` using an un-prefixed site path; `splitLocalePath` is the only reverse mapping. Both live in one module so a routing bug has one place to look.
- Catalog copy is a **bilingual catalog**: a tool's Chinese and English title, description, and keywords are both mandatory. English lives in `src/data/en-catalog/` (indexed by slug) and every batch is typed `Record<SlugsIn<...>, EnToolCopy>`, so a missing translation fails `tsc`, not the English page at runtime.
- Shell and shared UI strings live in `src/i18n/messages.ts`, one typed `Messages` implementation per locale. Parameterized strings use `{placeholder}` templates plus `formatMessage`; never store a function in a message (it cannot cross the Server/Client boundary).
- Server Components resolve the current language and pass only that language's strings to Client Components. Do not ship both languages' catalog to the browser.
- English copy is gated on `npm run check`: length ceilings, no CJK residue, and no `_Avoid (en)_` synonym from `GLOSSARY.md` (`src/data/en-catalog/{validate,glossary-gate}.test.ts`).
- Adding a language means adding one message dictionary, one catalog table, and one route-group entry — not editing every call site.
