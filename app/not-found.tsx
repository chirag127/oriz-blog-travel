import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/taxonomy';

export const metadata: Metadata = {
  title: 'Page not found | Oriz Travel',
  description: 'This page does not exist. Pick a travel topic instead.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">This page does not exist. Try a topic instead:</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        <li>
          <Link className="font-medium hover:underline" href="/">
            Latest travel guides
          </Link>
        </li>
        {CATEGORIES.map((category) => (
          <li key={category.slug}>
            <Link className="font-medium hover:underline" href={`/${category.slug}/`}>
              {category.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
