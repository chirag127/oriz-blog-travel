// MDX compile options shared by the pages (lib/mdx.tsx) and the content check (scripts/build-content.ts).
import type { CompileOptions } from '@mdx-js/mdx';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import { GLOSSARY } from './glossary.ts';
import { type FaqEntry, remarkCollect, remarkGlossary, type TocItem } from './remark.ts';

export interface Collected {
  readonly toc: TocItem[];
  readonly faq: FaqEntry[];
}

/** Components that posts may use. scripts/build-content.ts fails on any other capitalised tag. */
export const MDX_COMPONENTS: readonly string[] = ['Callout', 'Chart', 'ToolLink', 'Mermaid', 'Term'];

export function mdxOptions(collected: Collected): CompileOptions {
  return {
    remarkPlugins: [
      remarkGfm,
      remarkMdxMermaid,
      [remarkCollect, collected],
      [remarkGlossary, { terms: GLOSSARY }],
    ] as NonNullable<CompileOptions['remarkPlugins']>,
  };
}
