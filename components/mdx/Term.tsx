import Link from 'next/link';
import type { ReactNode } from 'react';
import { GLOSSARY_BY_ID } from '@/lib/glossary';

/** Glossary popover on the first use of a term (native popover API, so it needs no JavaScript). */
export function Term({ id, children }: { readonly id: string; readonly children?: ReactNode }) {
  const term = GLOSSARY_BY_ID.get(id);
  if (!term) return <>{children}</>;
  const popId = `term-${id}`;
  return (
    <>
      <button type="button" className="term" popoverTarget={popId} aria-describedby={popId}>
        {children}
      </button>
      <span id={popId} popover="auto" className="term-pop" data-pagefind-ignore="all">
        <strong className="block">{term.term}</strong>
        <span className="mt-1 block">{term.definition}</span>
        <Link href={`/glossary/#${term.id}`} className="mt-2 block text-sm underline underline-offset-2">
          All travel terms
        </Link>
      </span>
    </>
  );
}
