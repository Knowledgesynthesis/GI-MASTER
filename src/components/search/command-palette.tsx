import { Component, Suspense, use, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, BookA, BookOpen, Calculator, CornerDownLeft, FileText, Hash, Search, Stethoscope } from 'lucide-react';
import { useUi } from '@/stores/ui';
import { Dialog } from '@/components/ui/dialog';
import { Kbd } from '@/components/ui/kbd';
import { cn } from '@/lib/utils';
import { searchItems, type SearchItem, type SearchKind } from '@/lib/search';

const KIND: Record<SearchKind, { label: string; icon: typeof Search }> = {
  page: { label: 'Page', icon: FileText },
  module: { label: 'Module', icon: BookOpen },
  section: { label: 'Section', icon: Hash },
  tool: { label: 'Tool', icon: Calculator },
  term: { label: 'Glossary', icon: BookA },
  case: { label: 'Case', icon: Stethoscope },
};

let indexPromise: Promise<SearchItem[]> | undefined;
const getIndex = () =>
  (indexPromise ??= import('@/content/search-index').then(
    (m) => m.buildIndex().catch(() => m.BASE_INDEX),
    (err: unknown) => {
      indexPromise = undefined;
      throw err;
    },
  ));

const SUGGESTED = ['/tools/gbs', '/tools/meld', '/tools/apap-nomogram', '/tools/ap-severity', '/tools/hp-regimen', '/tools/asuc', '/assessment', '/cases'];

export function CommandPalette() {
  const open = useUi((s) => s.paletteOpen);
  const setPalette = useUi((s) => s.setPalette);
  return (
    <Dialog open={open} onClose={() => setPalette(false)} label="Search" className="flex max-h-[80vh] flex-col overflow-hidden">
      <PaletteBoundary>
        <Suspense fallback={<PaletteSkeleton />}>
          <Palette onDone={() => setPalette(false)} />
        </Suspense>
      </PaletteBoundary>
    </Dialog>
  );
}

function PaletteSkeleton() {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-4 text-muted-foreground">
      <Search className="h-5 w-5" /> Loading search…
    </div>
  );
}

class PaletteBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return <p className="p-6 text-sm text-muted-foreground">Search could not load. Check your connection and try again.</p>;
    return this.props.children;
  }
}

function Palette({ onDone }: { onDone: () => void }) {
  const index = use(getIndex());
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    if (query.trim()) return searchItems(index, query);
    return SUGGESTED.map((to) => index.find((i) => i.to === to)).filter((x): x is SearchItem => Boolean(x));
  }, [index, query]);

  useEffect(() => {
    list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (item: SearchItem | undefined) => {
    if (!item) return;
    onDone();
    navigate(item.to);
  };

  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
        <input
          data-autofocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(results.length - 1, a + 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              go(results[active]);
            }
          }}
          placeholder="Search topics, tools, terms, cases…"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          role="combobox"
          aria-expanded
          aria-controls="palette-results"
          aria-activedescendant={results[active] ? `palette-${active}` : undefined}
          aria-label="Search"
        />
      </div>
      <ul ref={list} id="palette-results" role="listbox" aria-label="Results" className="scrollbar-thin flex-1 overflow-y-auto p-2">
        {!query.trim() && <li className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Suggested</li>}
        {results.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted-foreground">No matches for “{query}”.</li>}
        {results.map((r, i) => {
          const k = KIND[r.kind];
          return (
            <li
              key={`${r.to}-${i}`}
              id={`palette-${i}`}
              role="option"
              aria-selected={i === active}
              data-active={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => go(r)}
              className={cn('flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5', i === active && 'bg-muted')}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-link">
                <k.icon className="h-4.5 w-4.5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{r.title}</span>
                {r.subtitle && <span className="block truncate text-sm text-muted-foreground">{r.subtitle}</span>}
              </span>
              <span className="hidden text-xs text-muted-foreground sm:inline">{k.label}</span>
              {i === active && <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />}
            </li>
          );
        })}
      </ul>
      <div className="hidden items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:flex">
        <span className="flex items-center gap-1">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> navigate
        </span>
        <span className="flex items-center gap-1">
          <Kbd>
            <CornerDownLeft className="h-3 w-3" />
          </Kbd>{' '}
          open
        </span>
        <span className="flex items-center gap-1">
          <Kbd>esc</Kbd> close
        </span>
      </div>
    </>
  );
}
