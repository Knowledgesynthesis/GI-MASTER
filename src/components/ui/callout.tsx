import type { ReactNode } from 'react';
import { Ban, BookOpenCheck, Info, Lightbulb, TriangleAlert, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export type CalloutTone = 'pearl' | 'pitfall' | 'action' | 'evidence' | 'myth' | 'note';

const STYLES: Record<CalloutTone, { icon: typeof Info; label: string; cls: string; iconCls: string }> = {
  pearl: { icon: Lightbulb, label: 'Pearl', cls: 'border-sky-500/30 bg-sky-500/[0.07]', iconCls: 'text-sky-700 dark:text-sky-400' },
  pitfall: { icon: TriangleAlert, label: 'Pitfall', cls: 'border-amber-500/35 bg-amber-500/[0.08]', iconCls: 'text-amber-700 dark:text-amber-400' },
  action: { icon: Zap, label: 'Do this', cls: 'border-indigo-500/30 bg-indigo-500/[0.07]', iconCls: 'text-indigo-600 dark:text-indigo-400' },
  evidence: { icon: BookOpenCheck, label: 'Evidence', cls: 'border-emerald-500/30 bg-emerald-500/[0.07]', iconCls: 'text-emerald-700 dark:text-emerald-400' },
  myth: { icon: Ban, label: 'Outdated', cls: 'border-rose-500/30 bg-rose-500/[0.07]', iconCls: 'text-rose-700 dark:text-rose-400' },
  note: { icon: Info, label: 'Note', cls: 'border-border bg-muted/50', iconCls: 'text-muted-foreground' },
};

export function Callout({ tone = 'note', title, children, className }: { tone?: CalloutTone; title?: ReactNode; children: ReactNode; className?: string }) {
  const s = STYLES[tone];
  const Icon = s.icon;
  return (
    <div className={cn('flex gap-3 rounded-2xl border p-4', s.cls, className)}>
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', s.iconCls)} aria-hidden />
      <div className="min-w-0 text-[15px] leading-relaxed">
        <p className={cn('mb-0.5 text-xs font-semibold tracking-wide uppercase', s.iconCls)}>{title ?? s.label}</p>
        <div className="text-foreground/90">{children}</div>
      </div>
    </div>
  );
}
