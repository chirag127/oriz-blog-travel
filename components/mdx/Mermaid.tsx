'use client';

import { useEffect, useId, useRef, useState } from 'react';

function isDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

/**
 * Mermaid diagram. mermaid.js (large) loads only when the diagram is near the viewport, and the diagram
 * source stays available as text for screen readers and when the script fails.
 */
export function Mermaid({ chart }: { readonly chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState<boolean | null>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setDark(isDark());
    const themeObserver = new MutationObserver(() => setDark(isDark()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const view = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          view.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    view.observe(el);
    return () => {
      themeObserver.disconnect();
      view.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || dark === null) return;
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: dark ? 'dark' : 'default',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        });
        const out = await mermaid.render(`${id}-${dark ? 'd' : 'l'}`, chart);
        if (!cancelled) setSvg(out.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [visible, dark, chart, id]);

  return (
    <figure className="mermaid-figure rounded-xl border bg-card p-4">
      <div ref={ref} className="flex min-h-24 justify-center overflow-x-auto">
        {svg ? (
          <div
            className="max-w-full"
            role="img"
            aria-label="Diagram"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: SVG from mermaid.render with securityLevel strict
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <p className="self-center text-sm text-muted-foreground">
            {failed ? 'The diagram could not be drawn. Its text is below.' : 'Loading diagram...'}
          </p>
        )}
      </div>
      <details className="mt-3 text-sm" open={failed}>
        <summary className="cursor-pointer text-muted-foreground">Diagram as text</summary>
        <pre className="mt-2 whitespace-pre-wrap">{chart}</pre>
      </details>
    </figure>
  );
}
