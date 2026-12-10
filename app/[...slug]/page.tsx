// Every page except the first home page: listings (paginated) and posts, from lib/routes.ts.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/views/ListingView';
import { PostView } from '@/components/views/PostView';
import { siteData } from '@/lib/data';
import { inCategory, inSubcategory } from '@/lib/listing';
import { findRoute, type Route, routePath, routeSegments } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

export const dynamicParams = false;

interface PageProps {
  readonly params: Promise<{ slug: string[] }>;
}

export function generateStaticParams(): { slug: string[] }[] {
  return siteData()
    .routes.filter((route) => !(route.kind === 'home' && route.page === 1))
    .map((route) => ({ slug: routeSegments(route) }));
}

function resolve(segments: readonly string[]): Route {
  const route = findRoute(siteData().routes, segments);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const route = resolve((await params).slug);
  const path = routePath(route);
  const { posts, bySlug } = siteData();
  if (route.kind === 'post') {
    const fm = bySlug.get(route.slug)?.frontmatter;
    if (!fm) notFound();
    return pageMetadata({
      title: fm.title,
      description: fm.description,
      path,
      type: 'article',
      publishedTime: fm.published,
      modifiedTime: fm.updated,
      keywords: fm.tags,
    });
  }
  const suffix = route.page > 1 ? `, page ${route.page}` : '';
  if (route.kind === 'home') {
    return pageMetadata({ title: `Latest travel guides${suffix}`, description: SITE.description, path });
  }
  const category = findCategory(route.category);
  if (!category) notFound();
  if (route.kind === 'category') {
    return pageMetadata({
      title: `${category.title} guides${suffix}`,
      description: category.description,
      path,
      noindex: inCategory(posts, category.slug).length === 0,
    });
  }
  const sub = findSubcategory(route.category, route.subcategory);
  if (!sub) notFound();
  return pageMetadata({
    title: `${sub.title}: ${category.title} guides${suffix}`,
    description: `${sub.title} guides in ${category.title.toLowerCase()}: ${category.description}`,
    path,
    noindex: inSubcategory(posts, category.slug, sub.slug).length === 0,
  });
}

export default async function CatchAllPage({ params }: PageProps) {
  const route = resolve((await params).slug);
  const { posts, bySlug, slugs } = siteData();
  if (route.kind === 'post') {
    const post = bySlug.get(route.slug);
    if (!post) notFound();
    return <PostView post={post} all={posts} slugs={slugs} />;
  }
  return <ListingView route={route} posts={posts} />;
}
