import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

const STYLES = {
  info: { Icon: Info, className: 'border-sky-500/40 bg-sky-500/5', label: 'Note' },
  tip: { Icon: Lightbulb, className: 'border-emerald-500/40 bg-emerald-500/5', label: 'Tip' },
  warning: { Icon: TriangleAlert, className: 'border-amber-500/50 bg-amber-500/10', label: 'Warning' },
} as const;

export interface CalloutProps {
  readonly type?: keyof typeof STYLES;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[type] ?? STYLES.info;
  const { Icon } = style;
  return (
    <aside role="note" className={`callout rounded-xl border p-4 ${style.className}`}>
      <p className="flex items-center gap-2 font-semibold">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {title ?? style.label}
      </p>
      <div className="callout-body mt-2">{children}</div>
    </aside>
  );
}
