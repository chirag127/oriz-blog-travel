import { join } from 'node:path';
import { compile } from '@mdx-js/mdx';
import { describe, expect, it } from 'vitest';
import { GLOSSARY } from '@/lib/glossary';
import {
  inCategory,
  internalHref,
  PAGE_SIZE,
  pageCount,
  pageSlice,
  pillarContext,
  relatedPosts,
} from '@/lib/listing';
import { mdxOptions } from '@/lib/mdx-config';
import { type Post, readingMinutes, readPosts, splitFrontmatter } from '@/lib/posts';
import { type FaqEntry, slugify, type TocItem } from '@/lib/remark';
import { buildRoutes, findRoute, routePath, routeSegments } from '@/lib/routes';
import { CATEGORIES, findCategory, findSubcategory } from '@/lib/taxonomy';

function makePost(overrides: Partial<Post['frontmatter']> & { slug: string }): Post {
  return {
    file: `content/${overrides.category ?? 'cars'}/${overrides.subcategory ?? 'new-car-buying'}/${overrides.slug}.mdx`,
    body: 'Sample post body with enough words to count.',
    frontmatter: {
      title: 'Sample Travel Guide Title Here',
      description:
        'A sample description that is long enough to satisfy the fifty character minimum length check.',
      hub: 'travel',
      category: 'cars',
      subcategory: 'new-car-buying',
      tags: ['cars'],
      type: 'supporting',
      tldr: 'A short plain summary of the post that is at least forty characters long.',
      author: 'Chirag Singhal',
      published: '2026-12-11',
      updated: '2026-12-11',
      sources: ['https://example.gov.in/rule'],
      ymyl: false,
      sensitive: false,
      lastChecked: '2026-12-11',
      ...overrides,
    },
  };
}

describe('taxonomy', () => {
  // The research note says 51, but its own lists add up to 54 (8+6+7+7+7+6+6+7).
  it('has 8 categories and 54 subcategories with unique slugs', () => {
    expect(CATEGORIES).toHaveLength(8);
    const totalSubs = CATEGORIES.reduce((sum, c) => sum + c.subcategories.length, 0);
    expect(totalSubs).toBe(54);
    const subSlugs = CATEGORIES.flatMap((c) => c.subcategories.map((s) => `${c.slug}/${s.slug}`));
    expect(new Set(subSlugs).size).toBe(54);
    expect(new Set(CATEGORIES.map((c) => c.slug)).size).toBe(8);
    expect(findCategory('driving')?.title).toBe('Driving and roads');
    expect(findSubcategory('driving', 'fastag-and-tolls')?.title).toBe('FASTag and tolls');
  });
});

describe('content validation', () => {
  it('validates every post in content/ with zero errors', () => {
    const { posts, errors } = readPosts(join(process.cwd(), 'content'));
    expect(errors).toEqual([]);
    expect(posts.length).toBeGreaterThanOrEqual(7);
  });

  it('rejects missing frontmatter', () => {
    expect(() => splitFrontmatter('# No frontmatter')).toThrow(/frontmatter/);
  });

  it('computes reading time of at least 1 minute', () => {
    expect(readingMinutes('short')).toBe(1);
    expect(readingMinutes('word '.repeat(660))).toBe(3);
  });
});

describe('listing, pagination, pillar and internal links', () => {
  it('paginates lists cleanly', () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    expect(pageCount(0)).toBe(1);
    expect(pageCount(25, PAGE_SIZE)).toBe(3);
    expect(pageSlice(items, 1, PAGE_SIZE)).toHaveLength(12);
    expect(pageSlice(items, 3, PAGE_SIZE)).toEqual([25]);
  });

  it('scores related posts by subcategory, category and shared tags', () => {
    const base = makePost({ slug: 'a', category: 'cars', subcategory: 'used-cars', tags: ['rc', 'rto'] });
    const sameSub = makePost({ slug: 'b', category: 'cars', subcategory: 'used-cars', tags: ['other'] });
    const sameCatTag = makePost({ slug: 'c', category: 'cars', subcategory: 'new-car-buying', tags: ['rc'] });
    const otherCatTag = makePost({
      slug: 'd',
      category: 'driving',
      subcategory: 'fastag-and-tolls',
      tags: ['rto'],
    });
    const unrelated = makePost({
      slug: 'e',
      category: 'international',
      subcategory: 'visas-and-entry',
      tags: ['visa'],
    });
    const picks = relatedPosts(base, [base, unrelated, otherCatTag, sameCatTag, sameSub]);
    expect(picks.map((p) => p.frontmatter.slug)).toEqual(['b', 'c', 'd']);
  });

  it('connects pillars and supporting posts in a category', () => {
    const pillar = makePost({
      slug: 'pillar-cars',
      type: 'pillar',
      category: 'cars',
      subcategory: 'new-car-buying',
    });
    const s1 = makePost({ slug: 'sub-1', type: 'supporting', category: 'cars', subcategory: 'used-cars' });
    expect(pillarContext(pillar, [pillar, s1]).supporting.map((p) => p.frontmatter.slug)).toEqual(['sub-1']);
    expect(pillarContext(s1, [pillar, s1]).pillar?.frontmatter.slug).toBe('pillar-cars');
  });

  it('maps travel /blog/<slug>/ links to hub paths and leaves external or other-hub links alone', () => {
    const slugs = new Set(['fastag-guide', 'puri-guide']);
    expect(internalHref('/blog/fastag-guide/', slugs)).toBe('/fastag-guide/');
    expect(internalHref('/blog/fastag-guide/#faq', slugs)).toBe('/fastag-guide/#faq');
    expect(internalHref('/blog/travel/cars/', slugs)).toBe('/cars/');
    expect(internalHref('/blog/other-hub-post/', slugs)).toBeNull();
    expect(internalHref('https://oriz.in/money/emi/', slugs)).toBeNull();
  });
});

describe('routes', () => {
  it('builds home, category, populated subcategory, paginated and flat post routes', () => {
    const posts = Array.from({ length: 13 }, (_, i) =>
      makePost({ slug: `post-${i + 1}`, category: 'cars', subcategory: 'new-car-buying' }),
    );
    const routes = buildRoutes(posts);
    expect(findRoute(routes, [])?.kind).toBe('home');
    expect(findRoute(routes, ['page', '2'])?.kind).toBe('home');
    expect(findRoute(routes, ['cars'])?.kind).toBe('category');
    expect(findRoute(routes, ['cars', 'page', '2'])?.kind).toBe('category');
    expect(findRoute(routes, ['cars', 'new-car-buying'])?.kind).toBe('subcategory');
    expect(findRoute(routes, ['cars', 'used-cars'])).toBeUndefined();
    expect(findRoute(routes, ['post-1'])?.kind).toBe('post');
    expect(routePath({ kind: 'post', slug: 'post-1' })).toBe('/post-1/');
    expect(
      routeSegments({
        kind: 'subcategory',
        category: 'cars',
        subcategory: 'new-car-buying',
        page: 2,
        pages: 2,
      }),
    ).toEqual(['cars', 'new-car-buying', 'page', '2']);
    expect(inCategory(posts, 'cars')).toHaveLength(13);
  });
});

describe('remark plugins (TOC, FAQ, glossary, mermaid)', () => {
  it('extracts TOC and FAQ entries and wraps only the first use of a glossary term', async () => {
    const mdx = [
      '## 1. Overview',
      '',
      'Use FASTag on NHAI roads. A second FASTag mention is not wrapped again.',
      '',
      '### Closed tolling',
      '',
      'One entry and exit pair counts once.',
      '',
      '```mermaid',
      'flowchart LR',
      '  A --> B',
      '```',
      '',
      '## 2. Frequently asked questions',
      '',
      '### Does FASTag work everywhere?',
      'It works on National Highway plazas.',
    ].join('\n');
    const toc: TocItem[] = [];
    const faq: FaqEntry[] = [];
    const compiled = String(await compile(mdx, mdxOptions({ toc, faq })));
    expect(slugify('1. Overview')).toBe('1-overview');
    expect(toc).toEqual([
      { id: '1-overview', title: '1. Overview', depth: 2 },
      { id: 'closed-tolling', title: 'Closed tolling', depth: 3 },
      { id: '2-frequently-asked-questions', title: '2. Frequently asked questions', depth: 2 },
    ]);
    expect(faq).toEqual([
      { question: 'Does FASTag work everywhere?', answer: 'It works on National Highway plazas.' },
    ]);
    expect(compiled).toContain('Mermaid');
    const fastagTerms = compiled.match(/id:\s*["']fastag["']/g) ?? [];
    expect(fastagTerms).toHaveLength(1);
    expect(GLOSSARY.length).toBeGreaterThan(20);
  });
});
