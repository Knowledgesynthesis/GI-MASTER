import { cn } from '@/lib/utils';

const LABEL = { 1: 'Core', 2: 'Intermediate', 3: 'Advanced' } as const;

export function Difficulty({ level, className }: { level: 1 | 2 | 3; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs text-muted-foreground', className)} title={`Difficulty: ${LABEL[level]}`}>
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span key={i} className={cn('h-1.5 w-3 rounded-full', i <= level ? 'bg-foreground/60' : 'bg-foreground/15')} />
        ))}
      </span>
      {LABEL[level]}
    </span>
  );
}
