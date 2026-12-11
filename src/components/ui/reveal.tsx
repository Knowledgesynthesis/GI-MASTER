import { useState, type ReactNode } from 'react';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Active-recall prompt: think first, then reveal. */
export function Reveal({ question, answer, className }: { question: ReactNode; answer: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn('rounded-2xl border border-dashed border-primary/35 bg-primary/[0.04] p-4', className)}>
      <p className="text-xs font-semibold tracking-wide text-link uppercase">Check yourself</p>
      <div className="mt-1 text-[15px] font-medium">{question}</div>
      {open ? (
        <div className="animate-fade-up mt-3 border-t border-primary/20 pt-3 text-[15px] leading-relaxed text-foreground/90">{answer}</div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-link transition hover:bg-primary/15"
        >
          <Eye className="h-4 w-4" /> Reveal answer
        </button>
      )}
    </div>
  );
}
