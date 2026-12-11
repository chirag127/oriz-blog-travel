# Oriz Travel blog hub: agent instructions

Static Next.js 16 blog hub served at `https://oriz.in/blog/travel/` from its own assets-only Cloudflare Worker. Read `okf/index.md` first.

## Location

- Repository `chirag127/oriz-blog-travel`, checked out as the submodule `hubs/oriz-blog-travel` inside the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps` and `kit/` = `oriz-kit`).
- Shared blog work (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules, new-hub template) lives in `oriz-guides`, not here.
- This repo builds on its own. It reads no sibling folders; the `@chirag127/*` packages come from `vendor/` tarballs.
- Commit and push here first, then bump the pointer in `oriz-guides`.

## Stack

- Next.js 16.5.1 App Router with `output: 'export'`, `trailingSlash: true`, `basePath: '/blog/travel'`.
- Build runs through webpack (`next build --webpack`), followed by Pagefind (`pagefind --site out --output-subdir pagefind`).
- MDX compiled at build time (`@mdx-js/mdx`, `fumadocs-core/mdx-plugins` for GFM and Mermaid, custom remark plugins for TOC, FAQ JSON-LD and glossary popovers). No MDX runtime ships to the browser.
- Shell, SEO, consent and ads come from vendored `@chirag127/*` tarballs in `vendor/`.
- Charts (`recharts`) and diagrams (`mermaid`) load lazily when near the viewport.
- TypeScript strict, Biome, Vitest, Wrangler 4.173.1 (assets-only Worker, `assets.base_path: '/blog/travel'`, `not_found_handling: '404-page'`, `run_worker_first: false`).

## Commands

Each command exits non-zero on failure.

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Validate content | `pnpm content` | `Content OK: N posts (...), M FAQ items.` |
| Type-check | `pnpm typecheck` | no output, exit 0 |
| Lint and format check | `pnpm lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `pnpm test` | `Test Files  1 passed (1)` |
| Build | `pnpm build` | `Finished in ... seconds` (Pagefind) |
| JS budget (300 KB) | `pnpm check:budget` | `Budget OK (max ... KB on ...; limit 300 KB gzip, N pages)` |
| File count (< 19,000) | `pnpm check:files` | `File count OK: N files in out (limit 19000)` |
| Local preview | `pnpm preview` | `Serving .../out at http://127.0.0.1:4334/blog/travel/` |
| Deploy | `pnpm deploy` | `Deployed oriz-blog-travel triggers` |

## Rules

- Keep every page at or under 300 KB gzipped first-load JS (`pnpm check:budget`).
- Keep `out/` under 19,000 files (`pnpm check:files`).
- Posts live at `content/<category>/<subcategory>/<slug>.mdx` and follow `lib/schema.ts`.
- Never show ads on posts with `sensitive: true` or on any AI output panel.
- Never add `oriz.in` routes in `wrangler.jsonc` until the Finalize stage; previews deploy to `workers.dev`.
- Keep `basePath` in `next.config.mjs`, `BASE_PATH` in `lib/site.ts`, `assets.base_path` in `wrangler.jsonc`, and `/blog/travel/` in `public/_headers` identical.

## Knowledge

- OKF v0.3 bundle in `okf/`. Update notes in place. Never create `CLAUDE.md` or `log.md`.
