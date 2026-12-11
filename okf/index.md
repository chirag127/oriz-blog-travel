---
okf_version: "0.3"
title: Oriz Travel blog knowledge
description: Content layout, frontmatter contract, migration record and decisions for the travel hub (oriz.in/blog/travel/).
license: "MIT"
---

# Oriz Travel blog knowledge

The travel hub covers travel, vehicles, driving and things to do. India first, with global comparisons.

- [Decisions](decisions.md): taxonomy, layout, frontmatter, migration and writing rules.

## Layout

- Repository `chirag127/oriz-blog-travel`, a submodule at `hubs/oriz-blog-travel` in the blog umbrella `chirag127/oriz-guides`, which is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (moved there 2026-12-11). Shared blog assets (`/blog/` index, RSS, redirects, cross-hub checks, taxonomy rules, new-hub template) live in `oriz-guides`. The hub has no relative paths to sibling repos.
- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/`, from frontmatter `slug`.
- Migration record: `migration.json` at the repo root.
- Site shell: Next.js 16 static export, `basePath: '/blog/travel'`, served by the assets-only Worker `oriz-blog-travel` (`wrangler.jsonc`, `assets.base_path: '/blog/travel'`, no main script).
- Listing URLs: `/blog/travel/<category>/`, `/blog/travel/<category>/<subcategory>/`, pages 2+ at `.../page/<n>/` (12 posts a page). Subcategories with no posts get no page.
- Post URLs in this build are `/blog/travel/<slug>/`. Links written as `/blog/<slug>/` in posts are rewritten to that path at build time (`lib/listing.ts` `internalHref`). Flat `/blog/<slug>/` redirects are a Finalize-stage job on the oriz.in root site.
- Build steps (`pnpm build`): `scripts/build-content.ts` (schema, taxonomy, folder, slug and MDX compile checks), `next build --webpack`, `scripts/postbuild.ts` (flattens Next.js 16 RSC segment files, same fix as oriz-documents), Pagefind.
- MDX compiles at build time with `@mdx-js/mdx`, `fumadocs-core` remark GFM and Mermaid plugins, and `lib/remark.ts` (heading IDs, TOC, FAQ JSON-LD, glossary popovers from `lib/glossary.ts`). Only `Callout`, `Chart`, `ToolLink`, `Mermaid` and `Term` are allowed.
- Charts (recharts) and Mermaid load lazily near the viewport. Ads (`@chirag127/ads`) are off unless `NEXT_PUBLIC_ADS_ENABLED` and a client are set, and never render on posts with `sensitive: true`.
- The taxonomy in `lib/taxonomy.ts` has 54 subcategories. The research note says 51, but its own lists add up to 54.
- Checks: JS budget 300 KB gzip per page (`pnpm check:budget`), file count under 19,000 (`pnpm check:files`). CI in `.github/workflows/ci.yml`, deploy in `deploy.yml` (repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).

## Categories

`cars`, `two-wheelers`, `driving`, `india-travel`, `international`, `trip-planning`, `travel-rewards`, `things-to-do`.
