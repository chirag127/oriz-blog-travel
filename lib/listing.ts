// Build-time listing helpers: pagination, related posts and pillar links. Pure functions, no I/O.
import type { Post } from './posts.ts';

export const PAGE_SIZE = 12;

export function pageCount(total: number, size: number = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

export function pageSlice<T>(items: readonly T[], page: number, size: number = PAGE_SIZE): T[] {
  return items.slice((page - 1) * size, page * size);
}

export function inCategory(posts: readonly Post[], category: string): Post[] {
  return posts.filter((p) => p.frontmatter.category === category);
}

export function inSubcategory(posts: readonly Post[], category: string, subcategory: string): Post[] {
  return posts.filter(
    (p) => p.frontmatter.category === category && p.frontmatter.subcategory === subcategory,
  );
}

/**
 * Related posts, scored: same subcategory +3, same category +2, +1 per shared tag. Posts with no link at all
 * (score 0) are left out. Ties go to the newer update.
 */
export function relatedPosts(post: Post, all: readonly Post[], limit = 4): Post[] {
  const fm = post.frontmatter;
  const tags = new Set(fm.tags);
  return all
    .filter((other) => other.frontmatter.slug !== fm.slug)
    .map((other) => {
      const o = other.frontmatter;
      let score = o.tags.filter((t) => tags.has(t)).length;
      if (o.category === fm.category) score += 2;
      if (o.category === fm.category && o.subcategory === fm.subcategory) score += 3;
      return { other, score };
    })
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) => b.score - a.score || b.other.frontmatter.updated.localeCompare(a.other.frontmatter.updated),
    )
    .slice(0, limit)
    .map((entry) => entry.other);
}

export interface PillarContext {
  /** For a supporting post: the pillar guide of its category (same subcategory first). */
  readonly pillar?: Post;
  /** For a pillar: the supporting posts of its category. */
  readonly supporting: Post[];
}

export function pillarContext(post: Post, all: readonly Post[]): PillarContext {
  const fm = post.frontmatter;
  const sameCategory = all.filter(
    (p) => p.frontmatter.category === fm.category && p.frontmatter.slug !== fm.slug,
  );
  if (fm.type === 'pillar') {
    return { supporting: sameCategory.filter((p) => p.frontmatter.type === 'supporting') };
  }
  const pillars = sameCategory.filter((p) => p.frontmatter.type === 'pillar');
  const pillar = pillars.find((p) => p.frontmatter.subcategory === fm.subcategory) ?? pillars[0];
  return { pillar, supporting: [] };
}

/**
 * Maps a link inside a post to a path in this hub (without the base path), or null for other links.
 * `/blog/<slug>/` and `/blog/travel/<path>` both point here when they match a known travel page.
 */
export function internalHref(href: string, slugs: ReadonlySet<string>): string | null {
  const [path = '', hash = ''] = href.split('#');
  const suffix = hash ? `#${hash}` : '';
  const travel = /^\/blog\/travel(\/.*)?$/.exec(path);
  if (travel) {
    const rest = travel[1] ?? '/';
    return `${rest.endsWith('/') ? rest : `${rest}/`}${suffix}`;
  }
  const flat = /^\/blog\/([a-z0-9-]+)\/?$/.exec(path);
  if (flat?.[1] && slugs.has(flat[1])) return `/${flat[1]}/${suffix}`;
  return null;
}
