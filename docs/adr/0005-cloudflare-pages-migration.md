# ADR 0005: Cloudflare Pages static export with Pages Functions for popular-tools stats

## Status

Supersedes ADR 0003 and ADR 0004 while preserving the privacy boundary (`{ slug, timestamp }` only, browser-local tools).

## Decision

Host the product on **Cloudflare Pages** (`online-toolbox` Pages project) so custom domains (including external DNS CNAME setups) can be attached cleanly without Workers Custom Domain constraints:

- Build the Next.js 16 application with `output: "export"` into `out/`, removing `@opennextjs/cloudflare`, `worker.mjs`, `NEXT_INC_CACHE_KV`, and `NEXT_CACHE_DO_QUEUE` (`@cloudflare/next-on-pages` is unmaintained and does not support Next.js 16).
- Parse `/search?q=` in `DirectoryClient` via `useSearchParams()` inside `<Suspense>` (matching `/?view=` in `HomeClient`), and mark `app/robots.ts` and `app/sitemap.ts` with `dynamic = "force-static"`.
- Serve `POST /api/stats/events` and `GET /api/stats/top` via same-origin **Cloudflare Pages Functions** (`functions/api/stats/events.ts`, `functions/api/stats/top.ts`) reusing `src/lib/stats-store.ts` and bound directly to `DB` (`online-toolbox-stats` D1) and `THROTTLE` (KV) in `wrangler.jsonc`.
- Return `Cache-Control: public, max-age=300, s-maxage=3600` on `GET /api/stats/top` so Cloudflare's CDN caches the 30-day popularity ranking at the edge for 1 hour.
- On the home page (`HomeClient`), hydrate deterministic catalog order on initial HTML (`getServerSnapshot() => null`), immediately apply the last cached ranking from `localStorage` (`toolbox:popularity:v1`, non-user-data read cache) via `useSyncExternalStore`, and silently refresh from `GET /api/stats/top` in the background (degrading cleanly to catalog order if unavailable).
- Replace the Workers `scheduled` cron with a daily GitHub Actions workflow (`.github/workflows/prune-stats.yml`) executing D1 retention pruning (>90 days) via `wrangler d1 execute`.
- Deploy interactive Cloudflare Pages previews (`--branch="pr-<number>"`) only for same-repo non-fork pull requests (`github.event.pull_request.head.repo.full_name == github.repository`), isolating preview stats as read-only via `ALLOWED_ORIGIN` rather than provisioning a second D1/KV pair.
- Run a scheduled synthetic probe workflow (`.github/workflows/synthetic-probe.yml`, every 6 hours + `workflow_dispatch`) sharing `scripts/probe-production.sh` with the post-deploy smoke test (`GET /`, `GET /en`, `GET /api/stats/top`, and `POST /api/stats/events` without `Origin` -> `403 origin_not_allowed`).

### One-time Preview Isolation & Secret Setup

1. **Cloudflare Pages Preview `ALLOWED_ORIGIN` (read-only stats isolation)**:
   - In Cloudflare Dashboard -> Workers & Pages -> `online-toolbox` -> **Settings** -> **Environment variables** -> **Preview**, set `ALLOWED_ORIGIN` (singular, matching `src/lib/stats-store.ts`) to the exact production origin without a trailing slash (e.g. `https://online-toolbox-bpc.pages.dev`, or your custom domain origin).
   - Effect: preview `*.pages.dev` deployments continue reading production popular-tools rankings via `GET /api/stats/top` (`200`), while `POST /api/stats/events` from any preview origin is rejected fail-closed with `403 origin_not_allowed`, preventing preview traffic from polluting production stats.
2. **GitHub `Preview` Environment Secrets**:
   - In GitHub Repository Settings -> **Environments** -> `Preview` (separate from the branch-restricted `Production` environment), configure `CLOUDFLARE_API_TOKEN` (Cloudflare Pages Edit permission) and `CLOUDFLARE_ACCOUNT_ID`. External fork PRs never reach the `preview` job or touch these secrets.

## Consequences

- Single Cloudflare Pages deployment target (`npm run deploy` / CI `wrangler pages deploy out`), with Playwright E2E running against `wrangler pages dev out` and local D1/KV simulation.
- `NEXT_PUBLIC_SITE_URL` remains build-time inlined for `robots.txt` and `sitemap.xml`; changing the custom domain requires updating `vars.NEXT_PUBLIC_SITE_URL` and redeploying.
- Removing OpenNext eliminates runtime SSR/ISR and Durable Object/KV cache bindings while preserving real cross-visitor 30-day tool popularity.
