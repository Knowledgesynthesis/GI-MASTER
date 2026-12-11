import { useState } from 'react';
import { Ban, CircleCheck, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RichText } from './rich-text';

/** Flip cards: an outdated belief on the front, the current evidence on the back. */
export function MythCards({ items }: { items: { myth: string; fact: string }[] }) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((m, i) => {
        const open = !!flipped[i];
        return (
          <div
            key={i}
            className={cn(
              'flex min-h-36 flex-col rounded-2xl border p-4 transition-colors',
              open ? 'border-emerald-500/35 bg-emerald-500/[0.06]' : 'border-rose-500/30 bg-rose-500/[0.05]',
            )}
          >
            {open ? (
              <div key="fact" className="animate-fade-in">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                  <CircleCheck className="h-4 w-4" aria-hidden /> Current evidence
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  <RichText text={m.fact} />
                </p>
              </div>
            ) : (
              <div key="myth" className="animate-fade-in">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-rose-700 uppercase dark:text-rose-400">
                  <Ban className="h-4 w-4" aria-hidden /> Outdated belief
                </p>
                <p className="mt-2 text-[15px] leading-snug font-medium">“{m.myth}”</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
              aria-pressed={open}
              className="mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-xs font-medium text-link hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden /> {open ? 'Back to the myth' : 'Show the evidence'}
            </button>
          </div>
        );
      })}
    </div>
  );
}
