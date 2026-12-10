import { FlaskConical } from 'lucide-react';
import { TRIALS } from '@/content/trials';
import { RichText } from './rich-text';

export function TrialCards({ ids }: { ids: string[] }) {
  const trials = ids.map((id) => TRIALS[id]).filter(Boolean);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {trials.map((t) => (
        <article key={t.id} className="flex flex-col rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
            <FlaskConical className="h-4 w-4" aria-hidden /> Landmark trial · {t.year}
          </div>
          <h4 className="mt-1.5 font-semibold">{t.name}</h4>
          <p className="mt-1 text-sm text-muted-foreground">{t.question}</p>
          <p className="mt-2 text-sm leading-relaxed">{t.result}</p>
          <p className="mt-auto pt-3 text-sm font-medium">
            <span className="text-emerald-700 dark:text-emerald-400">→ </span>
            <RichText text={`${t.takeaway} [@${t.source}]`} />
          </p>
        </article>
      ))}
    </div>
  );
}
