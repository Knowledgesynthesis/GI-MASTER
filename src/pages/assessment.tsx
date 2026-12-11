import { useMemo, useState } from 'react';
import { Link, useLoaderData, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, CircleX, GraduationCap, RotateCcw, Target } from 'lucide-react';
import type { ModuleId, Question } from '@/content/types';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { useProgress } from '@/stores/progress';
import { useKeydown } from '@/hooks/useHotkey';
import { Container, PageHeader } from '@/components/ui/page';
import { Segmented } from '@/components/ui/fields';
import { ProgressBar } from '@/components/ui/progress';
import { Difficulty } from '@/components/ui/difficulty';
import { Kbd } from '@/components/ui/kbd';
import { ACCENTS, buttonClass } from '@/components/ui/styles';
import { RichText } from '@/components/content/rich-text';
import { Citation } from '@/components/content/citation';
import { cn, hashString, seededRandom, shuffle, shuffledOrder } from '@/lib/utils';

type Mode = 'tutor' | 'exam';
type Pool = 'all' | 'unseen' | 'missed';
type Count = '10' | '20' | '40' | 'all';
interface Session {
  questions: Question[];
  seed: number;
  mode: Mode;
}

const LETTERS = 'ABCDEF';

export default function AssessmentPage() {
  const questions = useLoaderData() as Question[];
  const [params] = useSearchParams();
  const m = params.get('module');
  const initial = m && m in MODULE_BY_ID ? (m as ModuleId) : null;
  return <Quiz key={initial ?? 'all'} questions={questions} initial={initial} />;
}

function Quiz({ questions, initial }: { questions: Question[]; initial: ModuleId | null }) {
  const records = useProgress((s) => s.quiz);
  const [mods, setMods] = useState<ModuleId[]>(initial ? [initial] : []);
  const [count, setCount] = useState<Count>('10');
  const [mode, setMode] = useState<Mode>('tutor');
  const [pool, setPool] = useState<Pool>('all');
  const [session, setSession] = useState<Session | null>(null);

  const inModules = useMemo(() => questions.filter((q) => !mods.length || mods.includes(q.module)), [questions, mods]);
  const pools = useMemo(
    () => ({
      all: inModules,
      unseen: inModules.filter((q) => !records[q.id]),
      missed: inModules.filter((q) => records[q.id] && !records[q.id].last),
    }),
    [inModules, records],
  );
  const available = pools[pool];

  const start = (qs: Question[], m: Mode = mode) => {
    const seed = Math.floor(Math.random() * 1e9);
    const picked = shuffle(qs, seededRandom(seed));
    const n = count === 'all' ? picked.length : Math.min(picked.length, Number(count));
    setSession({ questions: picked.slice(0, n), seed, mode: m });
  };

  if (session) return <Run key={session.seed} session={session} onExit={() => setSession(null)} onRetry={(qs) => start(qs, session.mode)} />;

  const toggle = (id: ModuleId) => setMods((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const seen = Object.keys(records).length;
  const attempts = Object.values(records).reduce((n, r) => n + r.attempts, 0);
  const correct = Object.values(records).reduce((n, r) => n + r.correct, 0);

  return (
    <Container className="max-w-4xl pb-12">
      <title>Quiz · GI Master</title>
      <PageHeader
        eyebrow="Assessment"
        title="Question bank"
        icon={<GraduationCap className="h-6 w-6" />}
        description={`${questions.length} clinical vignettes with explained answers and sources. Answering from memory is what makes knowledge stick.`}
      />
      {seen > 0 && (
        <div className="mb-5 grid grid-cols-3 gap-3 text-center">
          {[
            { n: `${seen}/${questions.length}`, l: 'questions seen' },
            { n: `${attempts ? Math.round((correct / attempts) * 100) : 0}%`, l: 'accuracy' },
            { n: pools.missed.length, l: 'to revisit (selection)' },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-3">
              <p className="text-xl font-bold tabular">{s.n}</p>
              <p className="text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      )}
      <div className="space-y-6 rounded-3xl border border-border bg-card p-5 sm:p-6">
        <div>
          <p className="mb-2 text-sm font-medium">Modules {mods.length ? `(${mods.length} selected)` : '(all)'}</p>
          <div className="flex flex-wrap gap-2">
            {MODULES.map((mm) => {
              const on = mods.includes(mm.id);
              const n = questions.filter((q) => q.module === mm.id).length;
              return (
                <button
                  key={mm.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(mm.id)}
                  className={cn(
                    'flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition',
                    on ? cn(ACCENTS[mm.accent].border, ACCENTS[mm.accent].soft, 'text-foreground') : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: ACCENTS[mm.accent].hex }} aria-hidden />
                  {mm.short}
                  <span className="text-xs tabular">{n}</span>
                </button>
              );
            })}
            {mods.length > 0 && (
              <button type="button" onClick={() => setMods([])} className="px-2 text-sm text-link hover:underline">
                All modules
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <Segmented
            label="Questions"
            value={pool}
            onChange={setPool}
            options={[
              { value: 'all', label: `All ${pools.all.length}` },
              { value: 'unseen', label: `New ${pools.unseen.length}` },
              { value: 'missed', label: `Missed ${pools.missed.length}` },
            ]}
          />
          <Segmented
            label="How many"
            value={count}
            onChange={setCount}
            options={[
              { value: '10', label: '10' },
              { value: '20', label: '20' },
              { value: '40', label: '40' },
              { value: 'all', label: 'All' },
            ]}
          />
          <Segmented
            label="Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'tutor', label: 'Tutor', hint: 'Explanation after each answer' },
              { value: 'exam', label: 'Exam', hint: 'Review everything at the end' },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <p className="text-sm text-muted-foreground">
            {available.length
              ? `${count === 'all' ? available.length : Math.min(available.length, Number(count))} questions · ${mode === 'tutor' ? 'feedback after each' : 'feedback at the end'}`
              : 'No questions in this selection.'}
          </p>
          <button type="button" disabled={!available.length} onClick={() => start(available)} className={buttonClass('primary', 'lg')}>
            Start <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Container>
  );
}

function Run({ session, onExit, onRetry }: { session: Session; onExit: () => void; onRetry: (qs: Question[]) => void }) {
  const recordAnswer = useProgress((s) => s.recordAnswer);
  const { questions, seed, mode } = session;
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [pending, setPending] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const order = useMemo(() => shuffledOrder(q.options.length, seed + hashString(q.id)), [q, seed]);
  const answered = answers[idx] !== null;
  const revealed = mode === 'tutor' && answered;
  const score = answers.filter((a, i) => a !== null && a === questions[i].answer).length;

  const commit = (opt: number) => {
    if (answered) return;
    setAnswers((cur) => cur.map((x, i) => (i === idx ? opt : x)));
    recordAnswer(q.id, opt === q.answer);
  };
  const pick = (opt: number) => {
    if (answered) return;
    if (mode === 'tutor') commit(opt);
    else setPending(opt);
  };
  const next = () => {
    if (mode === 'exam' && !answered) {
      if (pending === null) return;
      commit(pending);
    }
    setPending(null);
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
      window.scrollTo({ top: 0 });
    } else setDone(true);
  };

  useKeydown((e) => {
    if (done) return;
    const n = Number(e.key);
    if (Number.isInteger(n) && n >= 1 && n <= order.length) {
      pick(order[n - 1]);
      return;
    }
    if (e.key === 'Enter' && (revealed || (mode === 'exam' && pending !== null))) {
      e.preventDefault();
      next();
    }
  });

  if (done) return <Results questions={questions} answers={answers} score={score} onExit={onExit} onRetry={onRetry} />;

  const mm = MODULE_BY_ID[q.module];
  const a = ACCENTS[mm.accent];
  const chosen = answers[idx] ?? pending;

  return (
    <Container className="max-w-3xl pb-14">
      <title>{`Question ${idx + 1} · Quiz · GI Master`}</title>
      <div className="sticky top-16 z-20 -mx-4 flex items-center gap-3 bg-background/90 px-4 py-3 backdrop-blur-lg sm:mx-0 sm:px-0">
        <button type="button" onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground">
          Exit
        </button>
        <ProgressBar value={(idx + (answered ? 1 : 0)) / questions.length} label="Quiz progress" />
        <span className="text-sm whitespace-nowrap text-muted-foreground tabular">
          {idx + 1}/{questions.length}
          {mode === 'tutor' && <span className="ml-2 font-medium text-foreground">· {score} ✓</span>}
        </span>
      </div>
      <article key={q.id} className="animate-fade-up mt-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', a.soft, a.text)}>{mm.short}</span>
          <span className="text-xs text-muted-foreground">{q.topic}</span>
          <Difficulty level={q.difficulty} className="ml-auto" />
        </div>
        <p className="mt-4 text-[17px] leading-relaxed">
          <RichText text={q.stem} />
        </p>
        <div className="mt-5 space-y-2" role="radiogroup" aria-label="Answer options">
          {order.map((oi, pos) => {
            const isChosen = chosen === oi;
            const isRight = oi === q.answer;
            return (
              <button
                key={oi}
                type="button"
                role="radio"
                aria-checked={isChosen}
                disabled={answered}
                onClick={() => pick(oi)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition disabled:cursor-default',
                  !revealed && !isChosen && 'border-border bg-card hover:border-primary/50 hover:bg-primary/[0.03]',
                  !revealed && isChosen && 'border-primary bg-primary/[0.06] ring-2 ring-primary/20',
                  revealed && isRight && 'border-emerald-500/50 bg-emerald-500/[0.08]',
                  revealed && isChosen && !isRight && 'animate-shake border-rose-500/50 bg-rose-500/[0.08]',
                  revealed && !isChosen && !isRight && 'border-border opacity-55',
                )}
              >
                <span
                  className={cn(
                    'grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-sm font-semibold',
                    revealed && isRight ? 'border-emerald-500 bg-emerald-500 text-white' : revealed && isChosen ? 'border-rose-500 bg-rose-500 text-white' : 'border-border',
                  )}
                >
                  {revealed && isRight ? <CheckCircle2 className="h-4 w-4" /> : revealed && isChosen ? <CircleX className="h-4 w-4" /> : LETTERS[pos]}
                </span>
                <span className="pt-0.5 leading-relaxed">
                  <RichText text={q.options[oi]} />
                </span>
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="animate-fade-up mt-5 rounded-2xl border border-border bg-card p-4">
            <p className={cn('font-semibold', answers[idx] === q.answer ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
              {answers[idx] === q.answer ? 'Correct' : 'Not quite'}
            </p>
            <p className="mt-1 text-[15px] leading-relaxed">
              <RichText text={q.explanation} /> {q.sources.length > 0 && <Citation ids={q.sources} />}
            </p>
          </div>
        )}
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="hidden text-xs text-muted-foreground sm:block">
            <Kbd>1</Kbd>–<Kbd>{order.length}</Kbd> choose · <Kbd>Enter</Kbd> continue
          </p>
          {(revealed || (mode === 'exam' && pending !== null)) && (
            <button type="button" onClick={next} className={cn(buttonClass('primary', 'lg'), 'ml-auto')}>
              {idx + 1 < questions.length ? 'Next question' : 'See results'} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </article>
    </Container>
  );
}

function Results({
  questions,
  answers,
  score,
  onExit,
  onRetry,
}: {
  questions: Question[];
  answers: (number | null)[];
  score: number;
  onExit: () => void;
  onRetry: (qs: Question[]) => void;
}) {
  const pct = Math.round((score / questions.length) * 100);
  const missed = questions.filter((q, i) => answers[i] !== q.answer);
  const byModule = MODULES.map((m) => {
    const idx = questions.map((q, i) => (q.module === m.id ? i : -1)).filter((i) => i >= 0);
    return { m, total: idx.length, right: idx.filter((i) => answers[i] === questions[i].answer).length };
  }).filter((x) => x.total > 0);

  return (
    <Container className="max-w-3xl pb-14">
      <title>Results · Quiz · GI Master</title>
      <div className="animate-pop mt-8 flex flex-col items-center gap-2 rounded-3xl border border-border bg-card p-8 text-center">
        <Target className="h-9 w-9 text-link" />
        <p className="text-4xl font-bold tabular">{pct}%</p>
        <p className="text-muted-foreground">
          {score} of {questions.length} correct · {pct >= 85 ? 'Mastery level.' : pct >= 70 ? 'Good — tighten the gaps below.' : 'Review the explanations, then retry the missed ones.'}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {missed.length > 0 && (
            <button type="button" onClick={() => onRetry(missed)} className={buttonClass('primary')}>
              <RotateCcw className="h-4 w-4" /> Retry {missed.length} missed
            </button>
          )}
          <button type="button" onClick={onExit} className={buttonClass('outline')}>
            New quiz
          </button>
          <Link to="/flashcards" className={buttonClass('ghost')}>
            Flashcards
          </Link>
        </div>
      </div>
      {byModule.length > 1 && (
        <div className="mt-5 space-y-2 rounded-2xl border border-border bg-card p-5">
          {byModule.map(({ m, total, right }) => (
            <div key={m.id} className="flex items-center gap-3 text-sm">
              <Link to={`/modules/${m.slug}`} className="w-20 shrink-0 font-medium hover:underline">
                {m.short}
              </Link>
              <ProgressBar value={right / total} barClass={ACCENTS[m.accent].solid} label={`${m.short} score`} />
              <span className="w-12 shrink-0 text-right text-muted-foreground tabular">
                {right}/{total}
              </span>
            </div>
          ))}
        </div>
      )}
      <h2 className="mt-8 mb-3 text-lg font-semibold">Review</h2>
      <ol className="space-y-2">
        {questions.map((q, i) => {
          const ok = answers[i] === q.answer;
          return (
            <li key={q.id}>
              <details className="group rounded-2xl border border-border bg-card" open={!ok}>
                <summary className="flex cursor-pointer list-none items-start gap-3 p-4">
                  {ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /> : <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />}
                  <span className="line-clamp-2 text-[15px] group-open:line-clamp-none">
                    <RichText text={q.stem} />
                  </span>
                </summary>
                <div className="space-y-2 border-t border-border px-4 py-3 text-[15px] leading-relaxed">
                  {!ok && answers[i] !== null && (
                    <p className="text-rose-700 dark:text-rose-400">
                      Your answer: <RichText text={q.options[answers[i]!]} />
                    </p>
                  )}
                  <p className="font-medium text-emerald-700 dark:text-emerald-400">
                    Answer: <RichText text={q.options[q.answer]} />
                  </p>
                  <p className="text-foreground/85">
                    <RichText text={q.explanation} /> {q.sources.length > 0 && <Citation ids={q.sources} />}
                  </p>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
