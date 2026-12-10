'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ChartSpec } from './chart-types';

const ChartView = lazy(() => import('./ChartView'));

/**
 * Chart from a spec written in the post. The chart library (recharts) loads only when the chart is near the
 * viewport. The data is also in a table, which is in the static HTML.
 */
export function Chart(props: ChartSpec) {
  const { title, xKey, series, data, note } = props;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const view = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          view.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    view.observe(el);
    return () => view.disconnect();
  }, []);

  return (
    <figure className="chart-figure rounded-xl border bg-card p-4">
      {title && <figcaption className="mb-3 font-semibold">{title}</figcaption>}
      <div ref={ref} className="h-72 w-full" aria-hidden="true">
        {visible && (
          <Suspense fallback={<p className="text-sm text-muted-foreground">Loading chart...</p>}>
            <ChartView {...props} />
          </Suspense>
        )}
      </div>
      {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Chart data as a table</summary>
        <div className="table-wrap mt-2">
          <table>
            <thead>
              <tr>
                <th scope="col">{xKey}</th>
                {series.map((s) => (
                  <th key={s.key} scope="col">
                    {s.label ?? s.key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static rows from the post
                <tr key={i}>
                  <td>{String(row[xKey] ?? '')}</td>
                  {series.map((s) => (
                    <td key={s.key}>{String(row[s.key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
