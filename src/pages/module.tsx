import { useEffect, useMemo, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock, GraduationCap, Layers, ListChecks, Stethoscope, Target, Trophy } from 'lucide-react';
import type { ModuleContent, ModuleMeta } from '@/content/types';
import { MODULES } from '@/content/modules';
import { toolsFor } from '@/content/tools';
import { useProgress } from '@/stores/progress';
import { Container } from '@/components/ui/page';
import { ProgressBar } from '@/components/ui/progress';
import { ACCENTS, buttonClass } from '@/components/ui/styles';
import { Blocks } from '@/components/content/blocks';
import { RichText } from '@/components/content/rich-text';
import { ModuleIcon } from '@/components/content/module-icon';
import { KIND_META } from '@/components/tools/kind-meta';
import { cn } from '@/lib/utils';

const EMPTY: string[] = [];

export default function ModulePage() {
  const { meta, content } = useLoaderData() as { meta: ModuleMeta; content: ModuleContent };
  const a = ACCENTS[meta.accent];
  const read = useProgress((s) => s.read[meta.id] ?? EMPTY);
  const setRead = useProgress((s) => s.setRead);
  const visit = useProgress((s) => s.visit);
  const [active, setActive] = useState(content.sections[0]?.id);
  const readSet = useMemo(() => new Set(read), [read]);
  const done = content.sections.filter((s) => readSet.has(s.id)).length;
  const complete = done === content.sections.length;
  const firstUnread = content.sections.find((s) => !readSet.has(s.id));
  const idx = MODULES.findIndex((m) => m.id === meta.id);
  const prev = MODULES[idx - 1];
  const next = MODULES[idx + 1];
  const tools = toolsFor(meta.id);

  useEffect(() => {
    const els = content.sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [content.sections]);

  useEffect(() => {
    if (active) visit(meta.id, active);
  }, [active, meta.id, visit]);

  const completeAndNext = (i: number) => {
    const s = content.sections[i];
    setRead(meta.id, s.id, true);
    const n = content.sections[i + 1];
    document.getElementById(n ? n.id : 'practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <title>{`${meta.title} · GI Master`}</title>
      <div className="no-print fixed inset-x-0 top-16 z-30 h-0.5">
        <div className="reading-progress h-full" style={{ background: a.hex }} />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className={cn('absolute inset-0 bg-gradient-to-br opacity-[0.08]', a.gradient)} aria-hidden />
        <div className="bg-dots absolute inset-0 opacity-40" aria-hidden />
        <Container className="relative py-8 sm:py-10">
          <Link to="/modules" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Learning path
          </Link>
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="animate-fade-up">
              <div className="flex items-center gap-3">
                <span className={cn('grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg', a.gradient)}>
                  <ModuleIcon name={meta.icon} className="h-6 w-6" />
                </span>
                <p className={cn('text-sm font-semibold tracking-wide uppercase', a.text)}>Module {meta.order} of {MODULES.length}</p>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{meta.title}</h1>
              <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">{meta.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {meta.minutes} min
                </span>
                <span className="flex items-center gap-1.5">
                  <ListChecks className="h-4 w-4" /> {content.sections.length} sections
                </span>
                <span className="flex items-center gap-1.5">
                  <Target className="h-4 w-4" /> {tools.length} interactive tools
                </span>
              </div>
              <div className="mt-5 flex max-w-md items-center gap-3">
                <ProgressBar value={done / content.sections.length} barClass={a.solid} label="Sections understood" />
                <span className="text-sm font-medium whitespace-nowrap tabular">
                  {done}/{content.sections.length}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`#${firstUnread?.id ?? 'practice'}`} className={buttonClass('primary', 'lg')}>
                  {complete ? 'Go to practice' : done ? 'Continue' : 'Start module'} <ArrowRight className="h-4 w-4" />
                </a>
                <Link to={`/assessment?module=${meta.id}`} className={buttonClass('outline', 'lg')}>
                  <GraduationCap className="h-4 w-4" /> Pre-test
                </Link>
              </div>
            </div>
            <div className="animate-fade-up rounded-2xl border border-border bg-card/80 p-5 backdrop-blur" style={{ animationDelay: '80ms' }}>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">By the end you can</p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {meta.objectives.map((o) => (
                  <li key={o} className="flex gap-2.5">
                    <Check className={cn('mt-0.5 h-4 w-4 shrink-0', a.text)} aria-hidden />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Mobile section chips */}
      <nav aria-label="Sections" className="no-print sticky top-16 z-20 border-b border-border bg-background/90 backdrop-blur-lg lg:hidden">
        <div className="scrollbar-thin flex gap-1.5 overflow-x-auto px-4 py-2">
          {content.sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition',
                active === s.id ? 'border-transparent bg-foreground text-background' : 'border-border text-muted-foreground',
              )}
            >
              {readSet.has(s.id) ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="tabular">{i + 1}</span>}
              <span className="max-w-[10rem] truncate">{s.title}</span>
            </a>
          ))}
        </div>
      </nav>

      <Container className="grid gap-10 py-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Desktop TOC */}
        <aside className="no-print hidden lg:block">
          <nav aria-label="Sections" className="sticky top-24 space-y-0.5">
            <p className="mb-2 px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">In this module</p>
            {content.sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? 'location' : undefined}
                className={cn(
                  'flex items-start gap-2.5 rounded-lg px-3 py-1.5 text-sm transition',
                  active === s.id ? cn('bg-muted font-medium text-foreground') : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {readSet.has(s.id) ? (
                  <CheckCircle2 className={cn('mt-0.5 h-4 w-4 shrink-0', a.text)} aria-label="done" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-40" aria-hidden />
                )}
                <span>
                  <span className="tabular">{i + 1}.</span> {s.title}
                </span>
              </a>
            ))}
            <a href="#practice" className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground">
              <Trophy className="h-4 w-4" /> Practice
            </a>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <div className={cn('rounded-2xl border p-5', a.border, a.soft)}>
            <p className={cn('text-xs font-semibold tracking-wide uppercase', a.text)}>The 60-second version</p>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
              {content.keyPoints.map((k, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className={cn('mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full', a.solid)} aria-hidden />
                  <span>
                    <RichText text={k} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {content.sections.map((s, i) => {
            const isRead = readSet.has(s.id);
            const n = content.sections[i + 1];
            return (
              <section key={s.id} id={s.id} className="scroll-mt-32 pt-12 lg:scroll-mt-24" aria-labelledby={`${s.id}-h`}>
                <p className={cn('text-sm font-semibold tabular', a.text)}>
                  {meta.short} · {i + 1}/{content.sections.length}
                </p>
                <h2 id={`${s.id}-h`} className="mt-1 mb-5 text-2xl font-bold tracking-tight text-balance">
                  {s.title}
                </h2>
                <Blocks blocks={s.blocks} />
                <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3">
                  <button
                    type="button"
                    onClick={() => setRead(meta.id, s.id, !isRead)}
                    aria-pressed={isRead}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition',
                      isRead ? cn(a.soft, a.text) : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {isRead ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                    {isRead ? 'Understood' : 'Mark as understood'}
                  </button>
                  <button type="button" onClick={() => completeAndNext(i)} className={buttonClass('primary', 'md')}>
                    {n ? (
                      <>
                        Got it — next: <span className="max-w-[12rem] truncate">{n.title}</span>
                      </>
                    ) : (
                      'Finish and practice'
                    )}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            );
          })}

          <section id="practice" className="scroll-mt-32 pt-14 lg:scroll-mt-24" aria-labelledby="practice-h">
            {complete && (
              <div className="animate-pop mb-6 flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-5">
                <Trophy className="h-8 w-8 shrink-0 text-emerald-500" />
                <div>
                  <p className="font-semibold">Module complete</p>
                  <p className="text-sm text-muted-foreground">Lock it in: retrieval practice beats rereading. Take the quiz, then review the cards over the next days.</p>
                </div>
              </div>
            )}
            <h2 id="practice-h" className="text-2xl font-bold tracking-tight">
              Practice {meta.short}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { to: `/assessment?module=${meta.id}`, icon: GraduationCap, title: 'Quiz', text: 'Board-style questions with explanations' },
                { to: `/cases?module=${meta.id}`, icon: Stethoscope, title: 'Cases', text: 'Decide step by step, get feedback' },
                { to: `/flashcards?module=${meta.id}`, icon: Layers, title: 'Flashcards', text: 'Spaced repetition of key facts' },
              ].map((c) => (
                <Link key={c.to} to={c.to} className={cn('group rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-lg', a.hover)}>
                  <c.icon className={cn('h-6 w-6', a.text)} />
                  <p className="mt-2 font-semibold">{c.title}</p>
                  <p className="text-sm text-muted-foreground">{c.text}</p>
                </Link>
              ))}
            </div>
            <h3 className="mt-8 mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">All {meta.short} tools</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {tools.map((t) => {
                const K = KIND_META[t.kind];
                return (
                  <Link key={t.id} to={`/tools/${t.id}`} className={cn('flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 text-sm transition', a.hover)}>
                    <K.icon className={cn('h-4 w-4 shrink-0', a.text)} aria-hidden />
                    <span className="font-medium">{t.title}</span>
                  </Link>
                );
              })}
            </div>
            <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Other modules">
              {prev ? (
                <Link to={`/modules/${prev.slug}`} className="rounded-2xl border border-border bg-card p-4 transition hover:bg-muted">
                  <p className="text-xs text-muted-foreground">← Previous module</p>
                  <p className="font-semibold">{prev.title}</p>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/modules/${next.slug}`} className="rounded-2xl border border-border bg-card p-4 text-right transition hover:bg-muted">
                  <p className="text-xs text-muted-foreground">Next module →</p>
                  <p className="font-semibold">{next.title}</p>
                </Link>
              )}
            </nav>
          </section>
        </div>
      </Container>
    </div>
  );
}
