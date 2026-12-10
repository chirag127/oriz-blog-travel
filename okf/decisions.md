---
type: Reference
description: Decisions behind the travel blog hub content (taxonomy, file layout, frontmatter, migration, YMYL and writing rules).
tags: [decisions, blog, travel, content, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- 8 categories and 51 subcategories, from the round 20 16-hub taxonomy (all recommended answers accepted).
- Categories: cars, two-wheelers, driving, india-travel, international, trip-planning, travel-rewards, things-to-do.
- Travel and motor insurance stay in the banking hub. Card forex markup stays in the banking hub. Posts here link to them.
- Pilgrimage logistics live here (`india-travel/pilgrimage-travel`). Festival history lives in the learn hub.

## File layout and URLs (2026-12-11)

- `content/<category>/<subcategory>/<slug>.mdx`.
- Post URLs stay flat at `/blog/<slug>/`. Moving a post between subcategories does not change its URL.

## Frontmatter contract (2026-12-11)

Every post has: `title`, `description`, `slug`, `hub` (`travel`), `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (`Chirag Singhal`), `published`, `updated`, `sources` (URLs), `ymyl`, `sensitive` (true turns ads off on that page), `lastChecked`.

## MDX components used (2026-12-11)

- `<Callout type title>`: info, tip and warning boxes. YMYL posts open with a "not advice" callout.
- `<Chart type title xKey series data note>`: chart spec, rendered by the shell.
- `<ToolLink app tool label>`: links to oriz.in apps (money: goal, emi; cards: compare).
- Mermaid code blocks for diagrams.
- Avoid a raw `<` followed by a non-letter in text (for example `<->`). MDX reads it as JSX and fails to compile.

## Migration (2026-12-11)

- Sources scanned: `oriz-site/src/content/library` (134), `oriz-site/content/blog` (476), `personal-finance-encyclopedia/legacy` (114).
- Only the 30-part `puri-travel-guide-bhubaneswar` series belongs to travel. 23 parts merged into `puri-jagannath-temple-travel-guide`, 7 (beach, Gundicha, Lokanath, Sudarshan, Narendra Tank, Raghurajpur, local food) into `puri-beyond-jagannath-temple-beaches-heritage-food`.
- The old series was a personal day-trip plan (one address, one date). The rewrite drops personal details and makes it a general guide.
- Old claims that could not be verified (exact token fees, kitchen numbers, "mysteries") were softened or framed as tradition.
- No library or legacy article belongs to travel. Motor insurance (`01-motor-insurance-zero-dep-vs-comprehensive`) belongs to the banking hub.
- Old sources are not deleted by this repo. Delete them only after the new posts are live.

## Fact sources (2026-12-11)

- Railways: Railway Board CC 10 of 2024 (60-day ARP), CC 08 of 2025 (Aadhaar and OTP Tatkal), IRCTC Tatkal FAQ (charges), refund rules 2015 and the 2026 amendment.
- FASTag Annual Pass: NHAI press release of 15 March 2026 (Rs 3,075 from 1 April 2026), Rajmargyatra terms and FAQ.
- Customs: PIB and CBIC notification on Baggage Rules 2026 (Rs 75,000, effective 2 February 2026).
- Puri: shreejagannatha.in visitor pages, Odisha Tourism (Rath Yatra 2026 dates, Golden Beach Blue Flag).
- The 2027 Rath Yatra date (5 July) comes from a report and a calendar, not an official notice. The post labels it indicative.
- The baggage duty rate (35% plus 10% surcharge) is a widely reported figure, not read from the tariff. The post says so.
