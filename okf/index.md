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

- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/`, from frontmatter `slug`.
- Migration record: `migration.json` at the repo root.
- The site shell (Next.js) is built later in the same repo by another stage.

## Categories

`cars`, `two-wheelers`, `driving`, `india-travel`, `international`, `trip-planning`, `travel-rewards`, `things-to-do`.
