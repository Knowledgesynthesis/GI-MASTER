import type { ReactNode } from 'react';
import type { Breakdown, Tone } from '@/lib/calculators/types';
import { cn } from '@/lib/utils';
import { TONES } from './styles';

export function ResultPanel({
  title = 'Result',
  score,
  max,
  tone,
  label,
  detail,
  breakdown,
  children,
  suffix,
  placeholder = 'Enter the values to see the result.',
  ready = true,
}: {
  title?: ReactNode;
  score?: ReactNode;
  max?: number;
  tone: Tone;
  label?: ReactNode;
  detail?: ReactNode;
  breakdown?: Breakdown[];
  children?: ReactNode;
  suffix?: ReactNode;
  placeholder?: ReactNode;
  ready?: boolean;
}) {
  const t = TONES[tone];
  const numeric = typeof score === 'number' && max ? Math.max(0, Math.min(1, score / max)) : undefined;
  return (
    <section
      aria-live="polite"
      className={cn(
        'relative overflow-hidden rounded-2xl border p-5 transition-colors',
        ready ? cn(t.border, t.soft) : 'border-dashed border-border bg-muted/30',
      )}
    >
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{title}</p>
      {!ready ? (
        <p className="mt-2 text-sm text-muted-foreground">{placeholder}</p>
      ) : (
        <>
          <div className="mt-1 flex flex-wrap items-end gap-x-3 gap-y-1">
            {score !== undefined && (
              <p className={cn('animate-pop text-4xl font-bold tracking-tight tabular', t.text)} key={String(score)}>
                {score}
                {max !== undefined && <span className="ml-1 text-base font-medium text-muted-foreground">/ {max}</span>}
                {suffix && <span className="ml-1 text-base font-medium text-muted-foreground">{suffix}</span>}
              </p>
            )}
            {label && <p className={cn('pb-1 text-base font-semibold', t.text)}>{label}</p>}
          </div>
          {numeric !== undefined && (
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <div className={cn('h-full rounded-full transition-[width] duration-500', t.bar)} style={{ width: `${numeric * 100}%` }} />
            </div>
          )}
          {detail && <div className="mt-3 text-[15px] leading-relaxed text-foreground/90">{detail}</div>}
          {breakdown && breakdown.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Score breakdown">
              {breakdown.map((b) => (
                <li key={b.label} className="rounded-lg bg-card/80 px-2 py-1 text-xs ring-1 ring-border">
                  <span className="font-semibold tabular">{b.points > 0 ? `+${b.points}` : b.points}</span>{' '}
                  <span className="text-muted-foreground">{b.label}</span>
                </li>
              ))}
            </ul>
          )}
          {children}
        </>
      )}
    </section>
  );
}
