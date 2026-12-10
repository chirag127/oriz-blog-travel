// Server only: compiles and evaluates a post at build time. The browser gets HTML, not an MDX runtime.
import { type EvaluateOptions, evaluate } from '@mdx-js/mdx';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import { type Collected, mdxOptions } from './mdx-config.ts';
import type { Post } from './posts.ts';
import type { FaqEntry, TocItem } from './remark.ts';

export interface CompiledPost {
  readonly Content: MDXContent;
  readonly toc: readonly TocItem[];
  readonly faq: readonly FaqEntry[];
}

const cache = new Map<string, Promise<CompiledPost>>();

export function compilePost(post: Post): Promise<CompiledPost> {
  const key = post.frontmatter.slug;
  let pending = cache.get(key);
  if (!pending) {
    const collected: Collected = { toc: [], faq: [] };
    const options = {
      ...(runtime as unknown as Pick<EvaluateOptions, 'Fragment' | 'jsx' | 'jsxs'>),
      ...mdxOptions(collected),
    } as EvaluateOptions;
    pending = evaluate(post.body, options).then((mod) => ({
      Content: mod.default,
      toc: collected.toc,
      faq: collected.faq,
    }));
    cache.set(key, pending);
  }
  return pending;
}
