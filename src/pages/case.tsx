import { useMemo, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ClipboardList, RotateCcw, Trophy, X, CircleX } from 'lucide-react';
import type { CaseStudy } from '@/content/types';
import { MODULE_BY_ID } from '@/content/modules';
import { useProgress } from '@/stores/progress';
import { Container } from '@/components/ui/page';
import { ProgressBar } from '@/components/ui/progress';
import { Difficulty } from '@/components/ui/difficulty';
import { ACCENTS, buttonClass } from '@/components/ui/styles';
import { RichText } from '@/components/content/rich-text';
import { Citation } from '@/components/content/citation';
import { citedIds } from '@/components/content/cite';
import { cn, hashString, shuffledOrder } from '@/lib/utils';

const FLAG = {
  high: 'text-orange-700 dark:text-orange-400',
  low: 'text-sky-700 dark:text-sky-400',
  critical: 'text-rose-700 dark:text-rose-400 font-semibold',
} as const;

export default function CasePage() {
  const c = useLoaderData() as CaseStudy;
  const m = MODULE_BY_ID[c.module];
  const a = ACCENTS[m.accent];
  const recordCase = useProgress((s) => s.recordCase);
  const [seed, setSeed] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [log, setLog] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const st = c.stages[stage];
  // Sources already cited inline in the teaching text are not repeated after it.
  const extraSources = (st.sources ?? []).filter((id) => !citedIds(st.teaching).has(id));
  const order = useMemo(() => (seed === null ? [] : shuffledOrder(st.options.length, seed + hashString(`${c.id}:${stage}`))), [seed, st, c.id, stage]);

  const start = () => {
    setSeed(Math.floor(Math.random() * 1e9));
    setStage(0);
    setChoice(null);
    setScore(0);
    setLog([]);
    setFinished(false);
  };

  const choose = (i: number) => {
    if (choice !== null) return;
    setChoice(i);
    const ok = st.options[i].correct;
    if (ok) setScore((s) => s + 1);
    setLog((l) => [...l, ok]);
  };

  const next = () => {
    if (stage + 1 < c.stages.length) {
      setStage(stage + 1);
      setChoice(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      recordCase(c.id, score, c.stages.length);
      setFinished(true);
    }
  };

  return (
    <Container className="max-w-3xl pb-14">
      <title>{`${c.title} · Cases · GI Master`}</title>
      <Link to="/cases" className="inline-flex items-center gap-1 pt-6 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All cases
      </Link>

      <header className="pt-4 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link to={`/modules/${m.slug}`} className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', a.soft, a.text)}>
            {m.title}
          </Link>
          <Difficulty level={c.difficulty} />
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">{c.title}</h1>
        <p className="mt-1 text-muted-foreground">{c.setting}</p>
      </header>

      {seed === null ? (
        <div className="animate-fade-up rounded-3xl border border-border bg-card p-6">
          <ClipboardList className={cn('h-8 w-8', a.text)} />
          <p className="mt-3 text-lg leading-relaxed">{c.summary}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {c.stages.length} decisions. Choose what you would do — your first answer at each step counts.
          </p>
          <button type="button" onClick={start} className={cn(buttonClass('primary', 'lg'), 'mt-5')}>
            Start case <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : finished ? (
        <div className="animate-fade-up space-y-5">
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-border bg-card p-8 text-center">
            <Trophy className={cn('h-10 w-10', score === c.stages.length ? 'text-amber-500' : a.text)} />
            <p className="text-3xl font-bold tabular">
              {score}/{c.stages.length}
            </p>
            <p className="text-muted-foreground">
              {score === c.stages.length ? 'Flawless management.' : score >= c.stages.length / 2 ? 'Solid — review the steps you missed.' : 'Worth another run after rereading the module.'}
            </p>
            <div className="mt-2 flex gap-1.5" role="img" aria-label={`Decisions: ${log.map((ok) => (ok ? 'correct' : 'incorrect')).join(', ')}`}>
              {log.map((ok, i) => (
                <span key={i} className={cn('grid h-7 w-7 place-items-center rounded-full text-white', ok ? 'bg-emerald-500' : 'bg-rose-500')} title={`Decision ${i + 1}: ${ok ? 'correct' : 'incorrect'}`}>
                  {ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Take-home points</p>
            <ul className="mt-3 space-y-2">
              {c.takeaways.map((t, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed">
                  <CheckCircle2 className={cn('mt-0.5 h-4.5 w-4.5 shrink-0', a.text)} />
                  <span>
                    <RichText text={t} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={start} className={buttonClass('outline')}>
              <RotateCcw className="h-4 w-4" /> Replay
            </button>
            <Link to={`/modules/${m.slug}`} className={buttonClass('outline')}>
              Review {m.short}
            </Link>
            <Link to="/cases" className={buttonClass('primary')}>
              More cases <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div key={stage} className="animate-fade-up space-y-5">
          <div className="flex items-center gap-3">
            <ProgressBar value={(stage + (choice !== null ? 1 : 0)) / c.stages.length} barClass={a.solid} label="Case progress" />
            <span className="text-sm whitespace-nowrap text-muted-foreground tabular">
              Step {stage + 1}/{c.stages.length}
            </span>
          </div>
          <article className="rounded-3xl border border-border bg-card p-5 sm:p-6">
            <p className={cn('text-xs font-semibold tracking-wide uppercase', a.text)}>{st.title}</p>
            <p className="mt-2 text-[16px] leading-relaxed">
              <RichText text={st.narrative} />
            </p>
            {st.data && (
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-2xl bg-muted/50 p-4 text-sm sm:grid-cols-3">
                {st.data.map((d) => (
                  <div key={d.label}>
                    <dt className="text-xs text-muted-foreground">{d.label}</dt>
                    <dd className={cn('font-medium tabular', d.flag && FLAG[d.flag])}>
                      {d.value}
                      {d.flag && <span className="sr-only"> ({d.flag})</span>}
                      {d.flag === 'high' && ' ↑'}
                      {d.flag === 'low' && ' ↓'}
                      {d.flag === 'critical' && ' !'}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
          <fieldset>
            <legend className="mb-3 text-lg font-semibold">
              <RichText text={st.question} />
            </legend>
            <div className="space-y-2">
              {order.map((oi) => {
                const o = st.options[oi];
                const picked = choice === oi;
                const reveal = choice !== null;
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => choose(oi)}
                    disabled={reveal}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition disabled:cursor-default',
                      !reveal && 'border-border bg-card hover:border-primary/50 hover:bg-primary/[0.03]',
                      reveal && o.correct && 'border-emerald-500/50 bg-emerald-500/[0.07]',
                      reveal && picked && !o.correct && 'animate-shake border-rose-500/50 bg-rose-500/[0.07]',
                      reveal && !picked && !o.correct && 'border-border opacity-60',
                    )}
                  >
                    {reveal && o.correct ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    ) : reveal && picked ? (
                      <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    ) : (
                      <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-border" />
                    )}
                    <span className="min-w-0">
                      <span className="block font-medium">{o.text}</span>
                      {reveal && (picked || o.correct) && (
                        <span className="animate-fade-in mt-1 block text-sm leading-relaxed text-foreground/80">
                          <RichText text={o.feedback} />
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          {choice !== null && (
            <div className="animate-fade-up space-y-4">
              <div className="rounded-2xl border border-primary/25 bg-primary/[0.05] p-4">
                <p className="text-xs font-semibold tracking-wide text-link uppercase">Teaching point</p>
                <p className="mt-1 text-[15px] leading-relaxed">
                  <RichText text={st.teaching} />
                  {extraSources.length ? (
                    <>
                      {' '}
                      <Citation ids={extraSources} />
                    </>
                  ) : null}
                </p>
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={next} className={buttonClass('primary', 'lg')} autoFocus>
                  {stage + 1 < c.stages.length ? 'Next step' : 'See results'} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </Container>
  );
}
