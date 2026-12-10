import { AdsProvider } from '@chirag127/ads';
import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { BlogShell } from '@/components/shell/BlogShell';
import { buildNav, siteData } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';
import './globals.css';

export const metadata: Metadata = pageMetadata({
  title: SITE.name,
  description: SITE.description,
  path: '/',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const { posts } = siteData();
  const footerCategories = CATEGORIES.map((c) => ({ title: c.title, href: `/${c.slug}/` }));
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme script from oriz-kit prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <AdsProvider
          enabled={process.env.NEXT_PUBLIC_ADS_ENABLED}
          client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
        >
          <BlogShell nav={buildNav(posts)} footerCategories={footerCategories}>
            {children}
          </BlogShell>
        </AdsProvider>
        <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" />
        <Analytics
          cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
          ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
          clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
        />
      </body>
    </html>
  );
}
