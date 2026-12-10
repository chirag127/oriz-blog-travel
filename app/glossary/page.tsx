import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GLOSSARY } from '@/lib/glossary';
import { pageMetadata, rootCrumbs } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Travel and vehicle glossary',
  description:
    'Plain meanings of Indian travel and vehicle terms: FASTag, Tatkal, TDR, RC, NOC, Bharat NCAP, LRS, TCS and more.',
  path: '/glossary/',
});

export default function GlossaryPage() {
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-6">
      <Breadcrumbs items={[...rootCrumbs(), { title: 'Glossary', href: '/glossary/' }]} />
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Travel and vehicle glossary</h1>
        <p className="text-muted-foreground">
          Short meanings of the terms used in our guides. In a guide, the first use of a term has a dotted
          underline: press it to see the meaning.
        </p>
      </header>
      <dl className="grid gap-4">
        {terms.map((term) => (
          <div key={term.id} id={term.id} className="scroll-mt-4 rounded-xl border p-4">
            <dt className="font-semibold">{term.term}</dt>
            <dd className="mt-1 text-muted-foreground">{term.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
