import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';
import { SOURCES, pubmedSearchUrl, sourceUrl } from '@/content/sources';
import { cn } from '@/lib/utils';
import { KIND_LABEL } from './kind-label';

interface Pos {
  left: number;
  top?: number;
  bottom?: number;
}

/** Citation chip — tap to see the full reference with DOI/PubMed links. */
export function Citation({ ids }: { ids: string[] }) {
  const [pos, setPos] = useState<Pos | null>(null);
  const panelId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const sources = ids.map((id) => SOURCES[id]).filter(Boolean);

  useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onDown = (e: PointerEvent) => {
      if (panel.current && !panel.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', close, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', close, { capture: true });
    };
  }, [pos]);

  if (!sources.length) return null;

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    if (pos) return setPos(null);
    const r = e.currentTarget.getBoundingClientRect();
    const width = Math.min(352, window.innerWidth - 16);
    const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
    const below = window.innerHeight - r.bottom > 260 || r.top < 260;
    setPos(below ? { left, top: r.bottom + 6 } : { left, bottom: window.innerHeight - r.top + 6 });
  };

  const label = sources.map((s) => s.short).join('; ');
  return (
    <>
      <button
        type="button"
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
        aria-expanded={!!pos}
        aria-controls={pos ? panelId : undefined}
        aria-label={`Source: ${label}`}
        className={cn(
          'mx-0.5 inline-flex max-w-full translate-y-[-1px] items-center rounded-md border px-1.5 py-px align-baseline text-[11px] font-semibold leading-4 whitespace-nowrap transition',
          pos
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-primary/25 bg-primary/[0.07] text-link hover:border-primary/50',
        )}
      >
        <span className="truncate">{label}</span>
      </button>
      {pos &&
        createPortal(
          <div
            ref={panel}
            id={panelId}
            role="dialog"
            aria-label="Reference"
            style={{ left: pos.left, top: pos.top, bottom: pos.bottom, width: Math.min(352, window.innerWidth - 16) }}
            className="animate-scale-in fixed z-[70] max-h-[60vh] overflow-y-auto rounded-2xl border border-border bg-card p-4 text-left shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPos(null)}
              className="absolute top-2.5 right-2.5 rounded-lg p-1 text-muted-foreground hover:bg-muted"
              aria-label="Close reference"
            >
              <X className="h-4 w-4" />
            </button>
            <ul className="space-y-4">
              {sources.map((s) => {
                const href = sourceUrl(s);
                return (
                  <li key={s.id} className="pr-6">
                    <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                      {KIND_LABEL[s.kind]} · {s.year}
                    </p>
                    <p className="mt-1 text-sm leading-snug font-semibold">{s.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{s.authors}</p>
                    <p className="text-xs text-muted-foreground italic">{s.journal}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium">
                      {href && (
                        <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-link hover:underline">
                          {s.doi ? 'DOI' : 'Link'} <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a href={pubmedSearchUrl(s)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-link hover:underline">
                        PubMed <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>,
          document.body,
        )}
    </>
  );
}
