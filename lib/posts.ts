// Reads and validates every post in content/ at build time. Node only (fs). Imports use .ts extensions so
// scripts/build-content.ts can run this file directly with Node type stripping.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { type Frontmatter, frontmatterSchema } from './schema.ts';
import { CATEGORIES, findCategory, findSubcategory } from './taxonomy.ts';

export interface Post {
  readonly frontmatter: Frontmatter;
  readonly body: string;
  /** Path from the repo root, with forward slashes. */
  readonly file: string;
}

/** Single-segment URLs that a post slug may not take. */
export const RESERVED_SLUGS: readonly string[] = ['page', 'glossary', 'pagefind', '_next', '404'];

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function splitFrontmatter(raw: string): { data: unknown; body: string } {
  const match = FRONTMATTER.exec(raw);
  if (!match) throw new Error('missing the --- frontmatter block at the top');
  return { data: parseYaml(match[1] ?? ''), body: raw.slice(match[0].length) };
}

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

export interface ReadResult {
  readonly posts: Post[];
  readonly errors: string[];
}

/** Newest first, then by title. */
export function sortPosts(posts: readonly Post[]): Post[] {
  return [...posts].sort(
    (a, b) =>
      b.frontmatter.published.localeCompare(a.frontmatter.published) ||
      b.frontmatter.updated.localeCompare(a.frontmatter.updated) ||
      a.frontmatter.title.localeCompare(b.frontmatter.title),
  );
}

export function readPosts(contentDir: string, root: string = process.cwd()): ReadResult {
  const posts: Post[] = [];
  const errors: string[] = [];
  const seen = new Map<string, string>();
  const categorySlugs = new Set(CATEGORIES.map((c) => c.slug));

  for (const full of mdxFiles(contentDir).sort()) {
    const file = relative(root, full).split(sep).join('/');
    let split: { data: unknown; body: string };
    try {
      split = splitFrontmatter(readFileSync(full, 'utf8'));
    } catch (error) {
      errors.push(`${file}: ${error instanceof Error ? error.message : String(error)}`);
      continue;
    }
    const parsed = frontmatterSchema.safeParse(split.data);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((i) => `${i.path.join('.') || '(root)'} ${i.message}`)
        .join('; ');
      errors.push(`${file}: frontmatter: ${issues}`);
      continue;
    }
    const fm = parsed.data;
    if (!findCategory(fm.category)) errors.push(`${file}: unknown category "${fm.category}"`);
    else if (!findSubcategory(fm.category, fm.subcategory))
      errors.push(`${file}: unknown subcategory "${fm.subcategory}" in "${fm.category}"`);
    const folder = relative(contentDir, full).split(sep).slice(0, -1).join('/');
    if (folder !== `${fm.category}/${fm.subcategory}`)
      errors.push(
        `${file}: folder "${folder}" does not match category/subcategory "${fm.category}/${fm.subcategory}"`,
      );
    if (RESERVED_SLUGS.includes(fm.slug) || categorySlugs.has(fm.slug))
      errors.push(`${file}: slug "${fm.slug}" is reserved`);
    const other = seen.get(fm.slug);
    if (other) errors.push(`${file}: slug "${fm.slug}" is also used by ${other}`);
    seen.set(fm.slug, file);
    posts.push({ frontmatter: fm, body: split.body, file });
  }
  return { posts: sortPosts(posts), errors };
}

let cache: Post[] | undefined;

/** All posts, validated once per process. Throws with every problem listed. */
export function loadPosts(): Post[] {
  if (cache) return cache;
  const { posts, errors } = readPosts(join(process.cwd(), 'content'));
  if (errors.length > 0) throw new Error(`Content errors:\n${errors.join('\n')}`);
  cache = posts;
  return posts;
}

export function wordCount(body: string): number {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter((w) => /[a-z0-9]/i.test(w)).length;
}

/** Reading time at 220 words a minute, at least 1. */
export function readingMinutes(body: string): number {
  return Math.max(1, Math.round(wordCount(body) / 220));
}
