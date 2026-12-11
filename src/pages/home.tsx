import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BookOpen, Flame, GraduationCap, Layers, Sparkles, Stethoscope } from 'lucide-react';
import type { ModuleId } from '@/content/types';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { TOOLS, TOOL_BY_ID, type ToolId } from '@/content/tools';
import { SOURCES } from '@/content/sources';
import { COUNTS } from '@/content/counts';
import { EVIDENCE_REVIEWED } from '@/content/meta';
import { UPDATES } from '@/content/updates';
import { useProgress, streak } from '@/stores/progress';
import { useFlashcards } from '@/stores/flashcards';
import { useNow } from '@/hooks/useNow';
import { Container } from '@/components/ui/page';
import { ProgressBar, ProgressRing } from '@/components/ui/progress';
import { ACCENTS, buttonClass } from '@/components/ui/styles';
import { ModuleIcon } from '@/components/content/module-icon';
import { RichText } from '@/components/content/rich-text';
import { KIND_META } from '@/components/tools/kind-meta';
import { GiMap } from '@/components/diagrams/gi-map';
import { cn } from '@/lib/utils';

const FEATURED: ToolId[] = ['gbs', 'apap-nomogram', 'meld', 'ap-severity', 'hp-regimen', 'asuc'];

export default function HomePage() {
  const read = useProgress((s) => s.read);
  const quiz = useProgress((s) => s.quiz);
  const days = useProgress((s) => s.days);
  const last = useProgress((s) => s.lastVisited);
  const cards = useFlashcards((s) => s.cards);
  const now = useNow();

  const doneOf = (id: ModuleId) => Math.min(MODULE_BY_ID[id].sectionCount, read[id]?.length ?? 0);
  const lastModule = last && last.module in MODULE_BY_ID ? MODULE_BY_ID[last.module as ModuleId] : undefined;
  const nextModule = MODULES.find((m) => doneOf(m.id) < m.sectionCount);
  const resume = lastModule && doneOf(lastModule.id) < lastModule.sectionCount ? lastModule : nextModule;
  const [selected, setSelected] = useState<ModuleId>(resume?.id ?? 'ugib');
  const sel = MODULE_BY_ID[selected];
  const selA = ACCENTS[sel.accent];

  const totalSections = MODULES.reduce((n, m) => n + m.sectionCount, 0);
  const doneSections = MODULES.reduce((n, m) => n + doneOf(m.id), 0);
  const reviewed = Object.values(cards);
  const due = reviewed.filter((c) => c.due <= now).length;
  const fresh = Math.max(0, COUNTS.flashcards - reviewed.length);
  const records = Object.values(quiz);
  const attempts = records.reduce((n, r) => n + r.attempts, 0);
  const correct = records.reduce((n, r) => n + r.correct, 0);
  const days_ = streak(days, new Date(now));
  const started = doneSections > 0 || attempts > 0 || reviewed.length > 0;

  const stats = [
    { n: MODULES.length, label: 'modules' },
    { n: TOOLS.length, label: 'clinical tools' },
    { n: COUNTS.questions, label: 'questions' },
    { n: COUNTS.cases, label: 'branching cases' },
    { n: Object.keys(SOURCES).length, label: 'cited sources' },
  ];

  return (
    <div>
      <title>GI Master — evidence-based gastroenterology, learned by doing</title>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden border-b border-border">
        <div className="bg-dots absolute inset-0 opacity-50" aria-hidden />
        <Container className="relative grid items-center gap-10 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:py-14">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/70 px-3 py-1 text-xs font-medium text-link backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Evidence reviewed {EVIDENCE_REVIEWED} · 2023–2026 guidelines
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl">
              Master GI emergencies <span className="bg-gradient-to-r from-teal-500 via-primary to-fuchsia-500 bg-clip-text text-transparent">by doing</span>, not rereading.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
              Bleeding, ulcers, gallstones, pancreatitis, liver failure and IBD — taught through calculators you can trust, decisions you make in real cases, and spaced recall. Every claim links to its
              source.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to={resume ? `/modules/${resume.slug}` : '/modules'} className={buttonClass('primary', 'lg')}>
                {started && resume ? `Continue: ${resume.short}` : 'Start learning'} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/cases" className={buttonClass('outline', 'lg')}>
                <Stethoscope className="h-4 w-4" /> Try a case
              </Link>
            </div>
            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-x-4 gap-y-3 sm:grid-cols-5">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-bold tabular">{s.n}</dd>
                  <dd className="text-xs text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="animate-fade-up grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_13rem]" style={{ animationDelay: '100ms' }}>
            <div className="mx-auto w-full max-w-[20rem]">
              <GiMap selected={selected} onSelect={setSelected} />
            </div>
            <div className={cn('rounded-2xl border bg-card/90 p-4 shadow-xl shadow-black/5 backdrop-blur transition-colors', selA.border)} aria-live="polite">
              <div className="flex items-center gap-2">
                <span className={cn('grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-white', selA.gradient)}>
                  <ModuleIcon name={sel.icon} className="h-4.5 w-4.5" />
                </span>
                <p className={cn('text-xs font-semibold uppercase', selA.text)}>Module {sel.order}</p>
              </div>
              <p className="mt-2 font-semibold leading-snug">{sel.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{sel.tagline}</p>
              <div className="mt-3 flex items-center gap-2">
                <ProgressBar value={doneOf(sel.id) / sel.sectionCount} barClass={selA.solid} label={`${sel.short} progress`} />
                <span className="text-xs text-muted-foreground tabular">
                  {doneOf(sel.id)}/{sel.sectionCount}
                </span>
              </div>
              <Link to={`/modules/${sel.slug}`} className={cn('mt-3 inline-flex items-center gap-1 text-sm font-semibold', selA.text)}>
                Open module <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="space-y-12 py-10">
        {/* Today */}
        <section aria-labelledby="today-h">
          <h2 id="today-h" className="sr-only">
            Today
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <Link to="/flashcards" className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/10 text-violet-700 dark:text-violet-400">
                <Layers className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">Flashcards</p>
                <p className="font-semibold">
                  {due > 0 ? `${due} due now` : reviewed.length ? 'All caught up' : `${fresh} ready to learn`}
                  {due > 0 && fresh > 0 && <span className="font-normal text-muted-foreground"> · {fresh} new</span>}
                </p>
              </div>
            </Link>
            <Link to="/assessment" className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-500/10 text-sky-700 dark:text-sky-400">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">Quiz accuracy</p>
                <p className="font-semibold">
                  {attempts ? `${Math.round((correct / attempts) * 100)}%` : 'No answers yet'}
                  <span className="font-normal text-muted-foreground"> · {Object.keys(quiz).length}/{COUNTS.questions} seen</span>
                </p>
              </div>
            </Link>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
              <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', days_ ? 'bg-orange-500/10 text-orange-500' : 'bg-muted text-muted-foreground')}>
                <Flame className={cn('h-6 w-6', days_ > 0 && 'animate-beat')} />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="font-semibold">
                  {days_} day{days_ === 1 ? '' : 's'}
                  <span className="font-normal text-muted-foreground">
                    {' '}
                    · {doneSections}/{totalSections} sections
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Path */}
        <section aria-labelledby="path-h">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 id="path-h" className="text-2xl font-bold tracking-tight">
                The learning path
              </h2>
              <p className="text-muted-foreground">From the bleeding patient to chronic disease — in the order you will need it.</p>
            </div>
            <Link to="/modules" className="hidden shrink-0 text-sm font-medium text-link hover:underline sm:inline">
              See all
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m) => {
              const a = ACCENTS[m.accent];
              const d = doneOf(m.id);
              return (
                <Link key={m.id} to={`/modules/${m.slug}`} className={cn('group relative overflow-hidden rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-lg', a.hover)}>
                  <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', a.gradient)} aria-hidden />
                  <div className="flex items-start justify-between gap-3">
                    <span className={cn('grid h-10 w-10 place-items-center rounded-xl', a.soft, a.text)}>
                      <ModuleIcon name={m.icon} className="h-5 w-5" />
                    </span>
                    <ProgressRing value={d / m.sectionCount} size={36} color={a.hex} label={`${d} of ${m.sectionCount} sections`}>
                      {m.order}
                    </ProgressRing>
                  </div>
                  <p className="mt-3 font-semibold">{m.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{m.tagline}</p>
                </Link>
              );
            })}
            <Link to="/cases" className="flex flex-col justify-between rounded-2xl border border-dashed border-primary/40 bg-primary/[0.04] p-4 transition hover:bg-primary/[0.08]">
              <Stethoscope className="h-6 w-6 text-link" />
              <div>
                <p className="mt-3 font-semibold">Then: put it together</p>
                <p className="text-sm text-muted-foreground">{COUNTS.cases} branching cases across all modules.</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Tools */}
        <section aria-labelledby="tools-h">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 id="tools-h" className="text-2xl font-bold tracking-tight">
                Bedside tools
              </h2>
              <p className="text-muted-foreground">Unit-aware, tested against the original derivations, with the evidence one tap away.</p>
            </div>
            <Link to="/tools" className="hidden shrink-0 text-sm font-medium text-link hover:underline sm:inline">
              All {TOOLS.length} tools
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((id) => {
              const t = TOOL_BY_ID[id];
              const a = ACCENTS[MODULE_BY_ID[t.module].accent];
              const K = KIND_META[t.kind];
              return (
                <Link key={id} to={`/tools/${id}`} className={cn('group flex gap-3 rounded-2xl border border-border bg-card p-4 transition hover:shadow-lg', a.hover)}>
                  <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl', a.soft, a.text)}>
                    <K.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{t.title}</p>
                    <p className="line-clamp-2 text-sm text-muted-foreground">{t.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Evidence updates */}
        <section aria-labelledby="updates-h">
          <h2 id="updates-h" className="text-2xl font-bold tracking-tight">
            What changed in the evidence
          </h2>
          <p className="text-muted-foreground">Practice-changing updates built into the modules — tap a citation to see the source.</p>
          <ol className="mt-4 space-y-2">
            {UPDATES.map((u) => (
              <li key={u.topic} className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="flex shrink-0 items-center gap-2 sm:w-48">
                  <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-bold text-link tabular">{u.year}</span>
                  <span className="font-semibold">{u.topic}</span>
                </span>
                <span className="text-[15px] leading-relaxed text-foreground/85">
                  <RichText text={u.text} />
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col items-center gap-3 rounded-3xl border border-border bg-card px-6 py-10 text-center">
          <BookOpen className="h-8 w-8 text-link" />
          <h2 className="text-xl font-bold tracking-tight">How to use GI Master</h2>
          <p className="max-w-2xl text-muted-foreground">
            Read a section, answer the “check yourself” prompt before revealing it, use the tool on the example patient, then mark it understood. Finish a module with its quiz, play a case, and let the
            flashcards bring facts back just before you forget them.
          </p>
        </section>
      </Container>
    </div>
  );
}
