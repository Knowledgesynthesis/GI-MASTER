import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, Clock, ListChecks, Wrench } from 'lucide-react';
import { MODULES } from '@/content/modules';
import { toolsFor } from '@/content/tools';
import { useProgress } from '@/stores/progress';
import { Container, PageHeader } from '@/components/ui/page';
import { ProgressRing } from '@/components/ui/progress';
import { ACCENTS } from '@/components/ui/styles';
import { ModuleIcon } from '@/components/content/module-icon';
import { cn } from '@/lib/utils';

export default function ModulesPage() {
  const read = useProgress((s) => s.read);
  const totalSections = MODULES.reduce((n, m) => n + m.sectionCount, 0);
  const doneSections = MODULES.reduce((n, m) => n + Math.min(m.sectionCount, read[m.id]?.length ?? 0), 0);
  const totalMinutes = MODULES.reduce((n, m) => n + m.minutes, 0);

  return (
    <Container>
      <title>Learning path · GI Master</title>
      <PageHeader
        eyebrow="Learning path"
        title="Seven modules, one clinical arc"
        description={`Ordered from the bleeding patient to chronic disease. About ${Math.round(totalMinutes / 60)} hours in total — every module mixes short reading, interactive tools, recall checks and cited evidence.`}
        actions={
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5">
            <ProgressRing value={doneSections / totalSections} size={40} color="var(--primary)">
              {Math.round((doneSections / totalSections) * 100)}%
            </ProgressRing>
            <div className="text-sm">
              <p className="font-semibold tabular">
                {doneSections}/{totalSections}
              </p>
              <p className="text-muted-foreground">sections done</p>
            </div>
          </div>
        }
      />
      <ol className="relative space-y-4 pb-10 before:absolute before:top-6 before:bottom-16 before:left-[27px] before:w-0.5 before:bg-gradient-to-b before:from-rose-400 before:via-teal-400 before:to-violet-400 before:opacity-40 sm:before:left-[31px]">
        {MODULES.map((m, i) => {
          const a = ACCENTS[m.accent];
          const done = Math.min(m.sectionCount, read[m.id]?.length ?? 0);
          const complete = done >= m.sectionCount;
          const tools = toolsFor(m.id).length;
          return (
            <li key={m.id} className="animate-fade-up relative flex gap-4" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="relative z-10 shrink-0 pt-4">
                <ProgressRing value={done / m.sectionCount} size={56} stroke={4} color={a.hex} className="bg-background" label={`${m.title}: ${done} of ${m.sectionCount} sections`}>
                  {complete ? <CheckCircle2 className="h-6 w-6" style={{ color: a.hex }} /> : <span className="text-base font-bold">{m.order}</span>}
                </ProgressRing>
              </div>
              <Link
                to={`/modules/${m.slug}`}
                className={cn('group flex-1 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg', a.hover)}
              >
                <div className="flex items-start gap-4">
                  <div className={cn('hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-sm sm:grid', a.gradient)}>
                    <ModuleIcon name={m.icon} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h2 className="text-lg font-semibold tracking-tight">{m.title}</h2>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" /> {m.minutes} min
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <ListChecks className="h-3.5 w-3.5" /> {m.sectionCount} sections
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Wrench className="h-3.5 w-3.5" /> {tools} tools
                      </span>
                    </div>
                    <p className="mt-1 text-[15px] text-pretty text-muted-foreground">{m.tagline}</p>
                    <ul className="mt-3 hidden gap-x-6 gap-y-1 text-sm text-foreground/80 md:grid md:grid-cols-2">
                      {m.objectives.slice(0, 4).map((o) => (
                        <li key={o} className="flex gap-2">
                          <span className={cn('mt-2 h-1.5 w-1.5 shrink-0 rounded-full', a.solid)} aria-hidden />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className={cn('mt-1 hidden items-center gap-1 text-sm font-semibold sm:flex', a.text)}>
                    {complete ? 'Review' : done ? 'Continue' : 'Start'}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
