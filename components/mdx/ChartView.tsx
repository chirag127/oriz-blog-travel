'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CHART_COLORS, type ChartSpec } from './chart-types';

const AXIS = { fill: 'currentColor', fontSize: 12 };
const TOOLTIP = {
  contentStyle: {
    background: 'var(--popover)',
    color: 'var(--popover-foreground)',
    border: '1px solid var(--border)',
    borderRadius: 8,
  },
};

/** Loaded lazily by Chart: this module pulls in recharts. */
export default function ChartView({ type = 'bar', xKey, series, data }: ChartSpec) {
  const rows = data as Record<string, string | number>[];
  const color = (i: number) => CHART_COLORS[i % CHART_COLORS.length];
  return (
    <ResponsiveContainer width="100%" height="100%">
      {type === 'line' ? (
        <LineChart data={rows} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid stroke="currentColor" strokeOpacity={0.12} />
          <XAxis dataKey={xKey} tick={AXIS} stroke="currentColor" />
          <YAxis tick={AXIS} stroke="currentColor" width={56} />
          <Tooltip {...TOOLTIP} />
          {series.length > 1 && <Legend />}
          {series.map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label ?? s.key}
              stroke={color(i)}
              strokeWidth={2.5}
              dot={{ r: 3 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      ) : (
        <BarChart data={rows} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <CartesianGrid stroke="currentColor" strokeOpacity={0.12} vertical={false} />
          <XAxis dataKey={xKey} tick={AXIS} stroke="currentColor" />
          <YAxis tick={AXIS} stroke="currentColor" width={56} />
          <Tooltip {...TOOLTIP} cursor={{ fill: 'currentColor', fillOpacity: 0.06 }} />
          {series.length > 1 && <Legend />}
          {series.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label ?? s.key}
              fill={color(i)}
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
