// Validates every post in content/ before Next.js builds: frontmatter schema, taxonomy match, folder match,
// unique/non-reserved slugs, MDX compilation, and known JSX components only.
import { join } from 'node:path';
import { compile } from '@mdx-js/mdx';
import { MDX_COMPONENTS, mdxOptions } from '../lib/mdx-config.ts';
import { readPosts } from '../lib/posts.ts';

const ALLOWED = new Set(MDX_COMPONENTS);
const JSX_TAG = /<([A-Z][A-Za-z0-9]*)\b/g;

function stripCode(body: string): string {
  return body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
}

const { posts, errors } = readPosts(join(process.cwd(), 'content'));
let faqCount = 0;

for (const post of posts) {
  const unknown = new Set<string>();
  for (const match of stripCode(post.body).matchAll(JSX_TAG)) {
    const tag = match[1];
    if (tag && !ALLOWED.has(tag)) unknown.add(tag);
  }
  if (unknown.size > 0) {
    errors.push(`${post.file}: unknown MDX component(s): ${[...unknown].join(', ')}`);
    continue;
  }
  const collected = { toc: [], faq: [] };
  try {
    await compile(post.body, mdxOptions(collected));
    faqCount += collected.faq.length;
  } catch (error) {
    errors.push(`${post.file}: MDX compile error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (errors.length > 0) {
  console.error(`Content check failed (${errors.length} error(s)):\n${errors.join('\n')}`);
  process.exit(1);
}

const pillars = posts.filter((p) => p.frontmatter.type === 'pillar').length;
console.log(
  `Content OK: ${posts.length} posts (${pillars} pillars, ${posts.length - pillars} supporting), ${faqCount} FAQ items.`,
);
