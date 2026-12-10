import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Single-select filter chips (aria-pressed buttons). */
export function FilterChips<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: ReactNode; dot?: string; count?: number }[];
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn('scrollbar-thin -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1', className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition',
              active ? 'border-transparent bg-foreground text-background' : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {o.dot && <span className="h-2 w-2 rounded-full" style={{ background: o.dot }} aria-hidden />}
            {o.label}
            {o.count !== undefined && <span className={cn('text-xs tabular', active ? 'opacity-70' : 'opacity-60')}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
