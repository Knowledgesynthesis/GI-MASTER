import { useState } from 'react';
import { ArrowLeft, Check, CircleCheck, CircleX, RotateCcw, Trophy } from 'lucide-react';
import type { DecisionTree, OrderSet, SortGame, Verdict } from '@/content/interactives';
import { RichText } from '@/components/content/rich-text';
import { Button } from '@/components/ui/button';
import { Tabs } from '@/components/ui/fields';
import { TONES } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

/* ───────────── Order-set challenge ───────────── */

const VERDICT_STYLE: Record<Verdict, { label: string; cls: string }> = {
  do: { label: 'Order it', cls: 'text-emerald-700 dark:text-emerald-400' },
  avoid: { label: 'Avoid', cls: 'text-rose-700 dark:text-rose-400' },
  optional: { label: 'Optional', cls: 'text-amber-700 dark:text-amber-400' },
};

export function OrderSetChallenge({ sets }: { sets: OrderSet[] }) {
  const [active, setActive] = useState(sets[0].id);
  const set = sets.find((s) => s.id === active) ?? sets[0];
  return (
    <div className="space-y-4">
      {sets.length > 1 && <Tabs label="Scenario" value={active} onChange={setActive} items={sets.map((s) => ({ value: s.id, label: s.title }))} />}
      <OrderSetRun key={set.id} set={set} />
    </div>
  );
}

function OrderSetRun({ set }: { set: OrderSet }) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const toggle = (i: number) =>
    setPicked((p) => {
      const n = new Set(p);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const correct = set.items.filter((it, i) => it.verdict === 'optional' || (it.verdict === 'do') === picked.has(i)).length;
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-muted/60 p-4 text-[15px] leading-relaxed">
        <p className="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Scenario</p>
        {set.scenario}
      </div>
      <p className="text-sm text-muted-foreground">Select every order you would write, then check.</p>
      <ul className="grid gap-2">
        {set.items.map((it, i) => {
          const on = picked.has(i);
          const right = it.verdict === 'optional' || (it.verdict === 'do') === on;
          return (
            <li key={i}>
              <button
                type="button"
                disabled={checked}
                onClick={() => toggle(i)}
                aria-pressed={on}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition disabled:cursor-default',
                  !checked && (on ? 'border-primary/60 bg-primary/[0.07]' : 'border-border bg-surface hover:bg-muted/60'),
                  checked && (right ? 'border-emerald-500/40 bg-emerald-500/[0.06]' : 'border-rose-500/40 bg-rose-500/[0.06]'),
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border',
                    on ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/40',
                  )}
                >
                  {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1 font-medium">{it.label}</span>
                {checked && (right ? <CircleCheck className="h-5 w-5 shrink-0 text-emerald-600" /> : <CircleX className="h-5 w-5 shrink-0 text-rose-600" />)}
              </button>
              {checked && (
                <p className="animate-fade-in px-3 pt-1.5 pb-1 text-sm leading-relaxed text-foreground/85">
                  <span className={cn('font-semibold', VERDICT_STYLE[it.verdict].cls)}>{VERDICT_STYLE[it.verdict].label}: </span>
                  <RichText text={it.why} />
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {checked ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 p-4">
          <p className="flex items-center gap-2 font-semibold">
            <Trophy className="h-5 w-5 text-amber-500" aria-hidden /> {correct} / {set.items.length} decisions correct
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPicked(new Set());
              setChecked(false);
            }}
          >
            <RotateCcw className="h-4 w-4" /> Try again
          </Button>
        </div>
      ) : (
        <Button onClick={() => setChecked(true)} className="w-full sm:w-auto">
          Check my orders
        </Button>
      )}
    </div>
  );
}

/* ───────────── Decision pathway ───────────── */

export function DecisionPathway({ tree }: { tree: DecisionTree }) {
  const [path, setPath] = useState<{ node: string; choice?: string }[]>([{ node: tree.start }]);
  const current = path[path.length - 1];
  const node = tree.nodes[current.node];
  const choose = (label: string, next: string) => setPath((p) => [...p.slice(0, -1), { node: current.node, choice: label }, { node: next }]);
  const back = () => setPath((p) => (p.length > 1 ? [...p.slice(0, -2), { node: p[p.length - 2].node }] : p));
  return (
    <div className="space-y-4">
      {path.length > 1 && (
        <ol className="space-y-1.5">
          {path.slice(0, -1).map((step, i) => (
            <li key={i} className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span className="text-muted-foreground">{tree.nodes[step.node].text}</span>
              <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-semibold text-link">{step.choice}</span>
            </li>
          ))}
        </ol>
      )}
      <div
        key={current.node}
        className={cn(
          'animate-fade-up rounded-2xl border p-4',
          node.options ? 'border-border bg-surface' : cn(TONES[node.tone ?? 'neutral'].border, TONES[node.tone ?? 'neutral'].soft),
        )}
      >
        <p className={cn('text-base font-semibold', !node.options && TONES[node.tone ?? 'neutral'].text)}>{node.text}</p>
        {node.detail && (
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
            <RichText text={node.detail} />
          </p>
        )}
        {node.options && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {node.options.map((o) => (
              <Button key={o.next + o.label} variant="outline" className="h-auto justify-start py-2.5 text-left whitespace-normal" onClick={() => choose(o.label, o.next)}>
                {o.label}
              </Button>
            ))}
          </div>
        )}
      </div>
      {path.length > 1 && (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={back}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setPath([{ node: tree.start }])}>
            <RotateCcw className="h-4 w-4" /> Restart
          </Button>
        </div>
      )}
    </div>
  );
}

/* ───────────── Sorting game ───────────── */

export function SortingGame({ game }: { game: SortGame }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const i = answers.length;
  const done = i >= game.items.length;
  const score = answers.filter((a, k) => a === game.items[k].bucket).length;
  const [reveal, setReveal] = useState<string | null>(null);
  const item = game.items[i];
  const bucketLabel = (id: string) => game.buckets.find((b) => b.id === id)?.label ?? id;

  if (done) {
    return (
      <div className="space-y-4">
        <div className="animate-pop flex items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] p-4">
          <Trophy className="h-7 w-7 text-amber-500" aria-hidden />
          <div>
            <p className="text-lg font-bold">
              {score} / {game.items.length}
            </p>
            <p className="text-sm text-muted-foreground">{score === game.items.length ? 'Perfect sort.' : 'Review the misses below.'}</p>
          </div>
        </div>
        <ul className="space-y-2">
          {game.items.map((it, k) =>
            answers[k] === it.bucket ? null : (
              <li key={k} className="rounded-xl border border-rose-500/30 bg-rose-500/[0.05] p-3 text-sm">
                <p className="font-medium">{it.label}</p>
                <p className="mt-1 text-foreground/85">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{bucketLabel(it.bucket)}</span> (you chose {bucketLabel(answers[k])}) —{' '}
                  <RichText text={it.why} />
                </p>
              </li>
            ),
          )}
        </ul>
        <Button variant="outline" size="sm" onClick={() => setAnswers([])}>
          <RotateCcw className="h-4 w-4" /> Play again
        </Button>
      </div>
    );
  }

  const answered = reveal !== null;
  const right = reveal === item.bucket;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{game.prompt}</span>
        <span className="shrink-0 pl-3 tabular">
          {i + 1}/{game.items.length}
        </span>
      </div>
      <div
        key={i}
        className={cn(
          'animate-fade-up rounded-2xl border p-5 text-center text-lg font-semibold',
          !answered && 'border-border bg-surface',
          answered && right && 'border-emerald-500/40 bg-emerald-500/[0.07]',
          answered && !right && 'animate-shake border-rose-500/40 bg-rose-500/[0.07]',
        )}
      >
        {item.label}
      </div>
      {answered ? (
        <div className="animate-fade-in space-y-3">
          <p className="text-sm leading-relaxed">
            <span className={cn('font-semibold', right ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
              {right ? 'Correct' : `Answer: ${bucketLabel(item.bucket)}`}
            </span>{' '}
            — <RichText text={item.why} />
          </p>
          <Button
            onClick={() => {
              setAnswers((a) => [...a, reveal ?? '']);
              setReveal(null);
            }}
          >
            {i + 1 === game.items.length ? 'See results' : 'Next'}
          </Button>
        </div>
      ) : (
        <div className={cn('grid gap-2', game.buckets.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {game.buckets.map((b) => (
            <Button key={b.id} variant="outline" size="lg" onClick={() => setReveal(b.id)}>
              {b.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
