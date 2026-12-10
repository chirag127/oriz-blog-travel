// Every static page of the hub, in one list. Pages, generateStaticParams and the sitemap all read it.
import { inCategory, inSubcategory, pageCount } from './listing.ts';
import type { Post } from './posts.ts';
import { CATEGORIES } from './taxonomy.ts';

export type Route =
  | { readonly kind: 'home'; readonly page: number; readonly pages: number }
  | { readonly kind: 'category'; readonly category: string; readonly page: number; readonly pages: number }
  | {
      readonly kind: 'subcategory';
      readonly category: string;
      readonly subcategory: string;
      readonly page: number;
      readonly pages: number;
    }
  | { readonly kind: 'post'; readonly slug: string };

function paged(base: string, page: number): string {
  return page > 1 ? `${base}page/${page}/` : base;
}

/** Site path without the base path, with a trailing slash. */
export function routePath(route: Route): string {
  switch (route.kind) {
    case 'home':
      return paged('/', route.page);
    case 'category':
      return paged(`/${route.category}/`, route.page);
    case 'subcategory':
      return paged(`/${route.category}/${route.subcategory}/`, route.page);
    case 'post':
      return `/${route.slug}/`;
  }
}

export function routeSegments(route: Route): string[] {
  return routePath(route).split('/').filter(Boolean);
}

/** Subcategories with no posts get no page. Categories always get one (noindex while empty). */
export function buildRoutes(posts: readonly Post[]): Route[] {
  const routes: Route[] = [];
  const homePages = pageCount(posts.length);
  for (let page = 1; page <= homePages; page++) routes.push({ kind: 'home', page, pages: homePages });
  for (const category of CATEGORIES) {
    const pages = pageCount(inCategory(posts, category.slug).length);
    for (let page = 1; page <= pages; page++)
      routes.push({ kind: 'category', category: category.slug, page, pages });
    for (const sub of category.subcategories) {
      const count = inSubcategory(posts, category.slug, sub.slug).length;
      if (count === 0) continue;
      const subPages = pageCount(count);
      for (let page = 1; page <= subPages; page++) {
        routes.push({
          kind: 'subcategory',
          category: category.slug,
          subcategory: sub.slug,
          page,
          pages: subPages,
        });
      }
    }
  }
  for (const post of posts) routes.push({ kind: 'post', slug: post.frontmatter.slug });
  return routes;
}

export function findRoute(routes: readonly Route[], segments: readonly string[]): Route | undefined {
  const path = segments.length === 0 ? '/' : `/${segments.join('/')}/`;
  return routes.find((route) => routePath(route) === path);
}
