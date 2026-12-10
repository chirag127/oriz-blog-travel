// Build-time data shared by every page: validated posts, the route list and the sidebar nav.
import type { NavGroup, SiteNav } from '@chirag127/layout';
import { inSubcategory } from './listing.ts';
import { loadPosts, type Post } from './posts.ts';
import { buildRoutes, type Route } from './routes.ts';
import { CATEGORIES } from './taxonomy.ts';

export interface SiteData {
  readonly posts: Post[];
  readonly routes: Route[];
  readonly slugs: ReadonlySet<string>;
  readonly bySlug: ReadonlyMap<string, Post>;
}

let data: SiteData | undefined;

export function siteData(): SiteData {
  if (data) return data;
  const posts = loadPosts();
  data = {
    posts,
    routes: buildRoutes(posts),
    slugs: new Set(posts.map((p) => p.frontmatter.slug)),
    bySlug: new Map(posts.map((p) => [p.frontmatter.slug, p])),
  };
  return data;
}

/** Left sidebar: one group per category with its subcategories that have posts. */
export function buildNav(posts: readonly Post[]): SiteNav {
  const groups: NavGroup[] = CATEGORIES.map((category) => ({
    title: category.title,
    items: category.subcategories
      .filter((sub) => inSubcategory(posts, category.slug, sub.slug).length > 0)
      .map((sub) => ({ title: sub.title, href: `/${category.slug}/${sub.slug}/` })),
    hub: { title: `All of ${category.title.toLowerCase()}`, href: `/${category.slug}/` },
  }));
  return {
    label: 'Travel topics',
    items: [{ title: 'Latest guides', href: '/' }],
    groups,
    bottomItems: [{ title: 'Glossary', href: '/glossary/' }],
  };
}
