export interface ChartSeries {
  readonly key: string;
  readonly label?: string;
}

export interface ChartSpec {
  readonly type?: 'bar' | 'line';
  readonly title?: string;
  readonly xKey: string;
  readonly series: readonly ChartSeries[];
  readonly data: readonly Record<string, string | number>[];
  readonly note?: string;
}

/** Series colours that read on both the light and the dark background. */
export const CHART_COLORS: readonly string[] = ['#2563eb', '#d97706', '#059669', '#db2777', '#7c3aed'];
