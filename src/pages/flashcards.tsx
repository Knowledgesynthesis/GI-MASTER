import { useMemo, useState } from 'react';
import { useLoaderData, useSearchParams } from 'react-router';
import { ArrowRight, Layers, PartyPopper, RotateCcw } from 'lucide-react';
import type { Flashcard, ModuleId } from '@/content/types';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { INTERVALS, useFlashcards, type Grade } from '@/stores/flashcards';
import { useNow, tickNow } from '@/hooks/useNow';
import { useKeydown } from '@/hooks/useHotkey';
import { Container, PageHeader } from '@/components/ui/page';
import { FilterChips } from '@/components/ui/chips';
import { ProgressBar } from '@/components/ui/progress';
import { Kbd } from '@/components/ui/kbd';
import { ACCENTS, buttonClass } from '@/components/ui/styles';
import { RichText } from '@/components/content/rich-text';
import { cn } from '@/lib/utils';

const NEW_PER_SESSION = 15;

export default function FlashcardsPage() {
  const cards = useLoaderData() as Flashcard[];
  const [params, setParams] = useSearchParams();
  const m = params.get('module');
  const mod: ModuleId | 'all' = m && m in MODULE_BY_ID ? (m as ModuleId) : 'all';
  return (
    <Container className="max-w-3xl pb-14">
      <title>Flashcards · GI Master</title>
      <PageHeader
        eyebrow="Spaced repetition"
        title="Flashcards"
        icon={<Layers className="h-6 w-6" />}
        description="Recall the answer before flipping. Cards you know come back after 1, 3, 7, 16 and 35 days; cards you miss come back in this session."
      />
      <FilterChips
        label="Module"
        value={mod}
        onChange={(v) => setParams(v === 'all' ? {} : { module: v }, { replace: true })}
        options={[
          { value: 'all', label: 'All', count: cards.length },
          ...MODULES.map((x) => ({ value: x.id, label: x.short, dot: ACCENTS[x.accent].hex, count: cards.filter((c) => c.module === x.id).length })),
        ]}
      />
      <Deck key={mod} cards={mod === 'all' ? cards : cards.filter((c) => c.module === mod)} />
    </Container>
  );
}

function Deck({ cards }: { cards: Flashcard[] }) {
  const state = useFlashcards((s) => s.cards);
  const grade = useFlashcards((s) => s.grade);
  const now = useNow();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [again, setAgain] = useState(0);

  const byId = useMemo(() => Object.fromEntries(cards.map((c) => [c.id, c])), [cards]);
  const due = cards.filter((c) => state[c.id] && state[c.id].due <= now).sort((a, b) => state[a.id].due - state[b.id].due);
  const fresh = cards.filter((c) => !state[c.id]);
  const boxes = [1, 2, 3, 4, 5].map((b) => cards.filter((c) => state[c.id]?.box === b).length);
  const mastered = boxes[3] + boxes[4];
  const nextDue = cards
    .map((c) => state[c.id]?.due)
    .filter((d): d is number => d !== undefined && d > now)
    .sort((a, b) => a - b)[0];

  const begin = (ids: string[]) => {
    setQueue(ids);
    setPos(0);
    setFlipped(false);
    setAgain(0);
  };
  const startDue = () => begin([...due.map((c) => c.id), ...fresh.slice(0, NEW_PER_SESSION).map((c) => c.id)]);
  const cram = () => begin([...cards].sort((a, b) => (state[a.id]?.box ?? 0) - (state[b.id]?.box ?? 0)).slice(0, 20).map((c) => c.id));

  const current = queue && pos < queue.length ? byId[queue[pos]] : undefined;

  const rate = (g: Grade) => {
    if (!current || !queue) return;
    grade(current.id, g);
    tickNow();
    if (g === 'again') {
      setQueue([...queue, current.id]);
      setAgain((n) => n + 1);
    }
    setPos(pos + 1);
    setFlipped(false);
  };

  useKeydown((e) => {
    if (!current) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setFlipped((f) => !f);
    } else if (flipped && ['1', '2', '3'].includes(e.key)) {
      rate((['again', 'good', 'easy'] as const)[Number(e.key) - 1]);
    }
  });

  if (queue && current) {
    const mm = MODULE_BY_ID[current.module];
    const a = ACCENTS[mm.accent];
    const st = state[current.id];
    return (
      <div className="mt-5">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setQueue(null)} className="text-sm text-muted-foreground hover:text-foreground">
            End
          </button>
          <ProgressBar value={pos / queue.length} label="Session progress" />
          <span className="text-sm whitespace-nowrap text-muted-foreground tabular">
            {pos + 1}/{queue.length}
          </span>
        </div>
        <div className="perspective mt-5">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Show question' : 'Show answer'}
            className={cn('preserve-3d grid w-full text-left transition-transform duration-500', flipped && 'rotate-y-180')}
          >
            <div className={cn('backface-hidden col-start-1 row-start-1 flex min-h-64 flex-col rounded-3xl border bg-card p-6 shadow-sm', a.border)}>
              <div className="flex items-center justify-between text-xs">
                <span className={cn('font-semibold', a.text)}>{mm.short}</span>
                <span className="text-muted-foreground">{st ? `Box ${st.box}` : 'New'}</span>
              </div>
              <p className="my-auto py-6 text-center text-xl leading-relaxed font-medium text-balance">
                <RichText text={current.front} />
              </p>
              <p className="text-center text-xs text-muted-foreground">Tap or press Space to flip</p>
            </div>
            <div className={cn('backface-hidden rotate-y-180 col-start-1 row-start-1 flex min-h-64 flex-col rounded-3xl border p-6 shadow-sm', a.border, 'bg-card')}>
              <p className={cn('text-xs font-semibold', a.text)}>Answer</p>
              <div className="my-auto py-4 text-center text-[17px] leading-relaxed text-balance">
                <RichText text={current.back} />
              </div>
            </div>
          </button>
        </div>
        <div className={cn('mt-4 grid grid-cols-3 gap-2 transition', !flipped && 'pointer-events-none opacity-0')} aria-hidden={!flipped}>
          {(
            [
              { g: 'again', label: 'Again', sub: '<10 min', cls: 'border-rose-500/40 hover:bg-rose-500/10 text-rose-700 dark:text-rose-400' },
              { g: 'good', label: 'Good', sub: `${INTERVALS[Math.min(4, st?.box ?? 0)]} d`, cls: 'border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' },
              { g: 'easy', label: 'Easy', sub: `${INTERVALS[Math.min(4, (st?.box ?? 0) + 1)]} d`, cls: 'border-sky-500/40 hover:bg-sky-500/10 text-sky-700 dark:text-sky-400' },
            ] as const
          ).map((b, i) => (
            <button key={b.g} type="button" tabIndex={flipped ? 0 : -1} onClick={() => rate(b.g)} className={cn('rounded-2xl border bg-card py-3 font-semibold transition', b.cls)}>
              {b.label}
              <span className="block text-xs font-normal text-muted-foreground">
                {b.sub} · <Kbd className="h-4 min-w-4 text-[10px]">{i + 1}</Kbd>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (queue && !current) {
    return (
      <div className="animate-pop mt-6 flex flex-col items-center gap-2 rounded-3xl border border-border bg-card p-8 text-center">
        <PartyPopper className="h-9 w-9 text-amber-500" />
        <p className="text-xl font-bold">Session complete</p>
        <p className="text-muted-foreground">
          {queue.length - again} cards reviewed{again ? ` · ${again} repeated` : ''}. Come back when cards are due — spacing is what makes memory durable.
        </p>
        <button type="button" onClick={() => setQueue(null)} className={cn(buttonClass('outline'), 'mt-2')}>
          Back to deck
        </button>
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-4">
      <div className="rounded-3xl border border-border bg-card p-6">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-3xl font-bold text-rose-700 tabular dark:text-rose-400">{due.length}</p>
            <p className="text-xs text-muted-foreground">due now</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-sky-700 tabular dark:text-sky-400">{fresh.length}</p>
            <p className="text-xs text-muted-foreground">new</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-emerald-700 tabular dark:text-emerald-400">{mastered}</p>
            <p className="text-xs text-muted-foreground">mastered (box 4–5)</p>
          </div>
        </div>
        <div className="mt-5 flex h-24 items-end gap-2" aria-label="Cards per Leitner box">
          {boxes.map((n, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-xs text-muted-foreground tabular">{n}</span>
              <div className="w-full rounded-t-md bg-primary/70" style={{ height: `${cards.length ? Math.max(4, (n / cards.length) * 64) : 4}px`, opacity: 0.35 + i * 0.15 }} />
              <span className="text-[11px] text-muted-foreground">Box {i + 1}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {due.length + fresh.length > 0 ? (
            <button type="button" onClick={startDue} className={buttonClass('primary', 'lg')}>
              Start review · {due.length + Math.min(NEW_PER_SESSION, fresh.length)} cards <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <p className="text-sm text-muted-foreground">
              All caught up{nextDue ? ` — next card due ${new Date(nextDue).toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' })}` : ''}.
            </p>
          )}
          {cards.length > 0 && (
            <button type="button" onClick={cram} className={buttonClass('outline', 'lg')}>
              <RotateCcw className="h-4 w-4" /> Practice weakest 20
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
