// Remark plugins that run at build time: heading IDs, table of contents, FAQ extraction and glossary terms.
import type { Heading, Nodes, Parent, PhrasingContent, Root, RootContent, Text } from 'mdast';

export interface TocItem {
  readonly id: string;
  readonly title: string;
  readonly depth: 2 | 3;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface GlossaryTerm {
  readonly id: string;
  readonly term: string;
  /** Exact, case-sensitive spellings to mark in the text. */
  readonly patterns: readonly string[];
  readonly definition: string;
}

/** GitHub-style heading slug: lowercase, punctuation removed, spaces become hyphens. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-');
}

export function createSlugger(): (text: string) => string {
  const counts = new Map<string, number>();
  return (text) => {
    const base = slugify(text) || 'section';
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

/** Plain text of a node (text and inline code only). */
export function nodeText(node: Nodes): string {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  if ('children' in node) return (node.children as Nodes[]).map(nodeText).join('');
  return '';
}

const FAQ_HEADING = /frequently asked questions|\bfaqs?\b/i;

export interface CollectOptions {
  readonly toc: TocItem[];
  readonly faq: FaqEntry[];
}

function setId(node: Heading, id: string): void {
  const data = (node.data ?? {}) as { hProperties?: Record<string, unknown> };
  node.data = { ...data, hProperties: { ...data.hProperties, id } } as Heading['data'];
}

/** Gives h2 to h4 IDs, collects h2 and h3 into `toc` (FAQ questions left out) and FAQ pairs into `faq`. */
export function remarkCollect(options: CollectOptions) {
  return (tree: Root): void => {
    const slug = createSlugger();
    let inFaq = false;
    let current: FaqEntry | undefined;
    for (const node of tree.children) {
      if (node.type === 'heading' && node.depth >= 2 && node.depth <= 4) {
        const title = nodeText(node).trim();
        const id = slug(title);
        setId(node, id);
        if (node.depth === 2) {
          inFaq = FAQ_HEADING.test(title);
          current = undefined;
          options.toc.push({ id, title, depth: 2 });
        } else if (inFaq && node.depth === 3) {
          current = { question: title, answer: '' };
          options.faq.push(current);
        } else if (node.depth === 3) {
          options.toc.push({ id, title, depth: 3 });
        }
        continue;
      }
      if (inFaq && current && (node.type === 'paragraph' || node.type === 'list')) {
        const text = nodeText(node).replace(/\s+/g, ' ').trim();
        current.answer = current.answer ? `${current.answer} ${text}` : text;
      }
    }
    for (let i = options.faq.length - 1; i >= 0; i--) {
      if (!options.faq[i]?.answer) options.faq.splice(i, 1);
    }
  };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SKIP_PARENTS = new Set(['heading', 'link', 'linkReference', 'mdxJsxTextElement', 'mdxJsxFlowElement']);

/**
 * Wraps the first use of each glossary term in a post with `<Term id>`, which renders a popover.
 * Headings, links and components are left alone.
 */
export function remarkGlossary(options: { readonly terms: readonly GlossaryTerm[] }) {
  const matchers = options.terms.map((term) => ({
    term,
    regex: new RegExp(`(?<![\\w-])(?:${term.patterns.map(escapeRegExp).join('|')})(?![\\w-])`),
  }));
  return (tree: Root): void => {
    const used = new Set<string>();

    /** New nodes for a text value, or null when no unused term occurs in it. */
    const split = (value: string): PhrasingContent[] | null => {
      const out: PhrasingContent[] = [];
      let rest = value;
      for (;;) {
        let best: { index: number; text: string; id: string } | undefined;
        for (const { term, regex } of matchers) {
          if (used.has(term.id)) continue;
          const m = regex.exec(rest);
          if (m && (!best || m.index < best.index)) best = { index: m.index, text: m[0], id: term.id };
        }
        if (!best) break;
        used.add(best.id);
        if (best.index > 0) out.push({ type: 'text', value: rest.slice(0, best.index) });
        out.push({
          type: 'mdxJsxTextElement',
          name: 'Term',
          attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: best.id }],
          children: [{ type: 'text', value: best.text }],
        } as unknown as PhrasingContent);
        rest = rest.slice(best.index + best.text.length);
      }
      if (out.length === 0) return null;
      if (rest) out.push({ type: 'text', value: rest });
      return out;
    };

    const walk = (parent: Parent): void => {
      if (SKIP_PARENTS.has(parent.type)) return;
      const next: RootContent[] = [];
      let changed = false;
      for (const child of parent.children as RootContent[]) {
        if (child.type === 'text') {
          const parts = split((child as Text).value);
          if (parts) {
            changed = true;
            next.push(...(parts as RootContent[]));
            continue;
          }
        } else if ('children' in child) {
          walk(child as Parent);
        }
        next.push(child);
      }
      if (changed) parent.children = next as Parent['children'];
    };

    walk(tree);
  };
}
