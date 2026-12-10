import { Link, useLoaderData, useSearchParams } from 'react-router';
import { ArrowRight, CheckCircle2, Stethoscope } from 'lucide-react';
import type { CaseStudy, ModuleId } from '@/content/types';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { useProgress } from '@/stores/progress';
import { Container, EmptyState, PageHeader } from '@/components/ui/page';
import { FilterChips } from '@/components/ui/chips';
import { Difficulty } from '@/components/ui/difficulty';
import { ACCENTS } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

export default function CasesPage() {
  const cases = useLoaderData() as CaseStudy[];
  const records = useProgress((s) => s.cases);
  const [params, setParams] = useSearchParams();
  const mod = (params.get('module') ?? 'all') as ModuleId | 'all';
  const list = cases.filter((c) => mod === 'all' || c.module === mod);
  const present = MODULES.filter((m) => cases.some((c) => c.module === m.id));

  return (
    <Container className="pb-12">
      <title>Cases · GI Master</title>
      <PageHeader
        eyebrow="Case simulator"
        title="Clinical cases"
        description="Real-world patients unfold stage by stage. Commit to a decision, get immediate feedback with the evidence, and see how the case evolves."
        icon={<Stethoscope className="h-6 w-6" />}
      />
      <FilterChips
        label="Module"
        value={mod}
        onChange={(v) => setParams(v === 'all' ? {} : { module: v }, { replace: true })}
        options={[{ value: 'all', label: 'All', count: cases.length }, ...present.map((m) => ({ value: m.id, label: m.short, dot: ACCENTS[m.accent].hex, count: cases.filter((c) => c.module === m.id).length }))]}
      />
      {list.length === 0 ? (
        <EmptyState title="No cases for this module yet" />
      ) : (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {list.map((c, i) => {
            const m = MODULE_BY_ID[c.module];
            const a = ACCENTS[m.accent];
            const rec = records[c.id];
            return (
              <Link
                key={c.id}
                to={`/cases/${c.id}`}
                className={cn('group animate-fade-up flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg', a.hover)}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', a.soft, a.text)}>{m.title}</span>
                  <Difficulty level={c.difficulty} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">{c.title}</h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">{c.setting}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{c.summary}</p>
                </div>
                <div className="mt-auto flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{c.stages.length} decisions</span>
                  {rec ? (
                    <span className="flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Best {rec.best}/{rec.total}
                    </span>
                  ) : (
                    <span className={cn('flex items-center gap-1 font-semibold', a.text)}>
                      Start <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Container>
  );
}
