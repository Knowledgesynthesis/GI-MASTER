import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search } from 'lucide-react';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { TOOLS } from '@/content/tools';
import type { ModuleId } from '@/content/types';
import { KIND_META } from '@/components/tools/kind-meta';
import { Container, EmptyState, PageHeader } from '@/components/ui/page';
import { FilterChips } from '@/components/ui/chips';
import { ACCENTS, inputClass } from '@/components/ui/styles';
import { normalize } from '@/lib/search';
import { cn } from '@/lib/utils';

export default function ToolsPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const mod = (params.get('module') ?? 'all') as ModuleId | 'all';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const tokens = normalize(q).split(' ').filter(Boolean);
    return TOOLS.filter((t) => mod === 'all' || t.module === mod).filter((t) => {
      if (!tokens.length) return true;
      const hay = normalize(`${t.title} ${t.description} ${(t.keywords ?? []).join(' ')} ${MODULE_BY_ID[t.module].short}`);
      return tokens.every((tok) => hay.includes(tok));
    });
  }, [q, mod]);

  return (
    <Container>
      <title>Clinical tools · GI Master</title>
      <PageHeader
        eyebrow="Toolbox"
        title="Clinical tools"
        description={`${TOOLS.length} calculators, pathways and interactives — each validated against its source and linked to the evidence. Lab inputs accept US or SI units.`}
      />
      <div className="sticky top-16 z-20 -mx-4 space-y-3 bg-background/90 px-4 py-3 backdrop-blur-lg sm:mx-0 sm:px-0">
        <label className="relative block">
          <span className="sr-only">Filter tools</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => update('q', e.target.value)} placeholder="Filter: MELD, Blatchford, cholangitis, SAAG…" className={cn(inputClass, 'pl-9')} />
        </label>
        <FilterChips
          label="Module"
          value={mod}
          onChange={(v) => update('module', v)}
          options={[
            { value: 'all', label: 'All', count: TOOLS.length },
            ...MODULES.map((m) => ({ value: m.id, label: m.short, dot: ACCENTS[m.accent].hex, count: TOOLS.filter((t) => t.module === m.id).length })),
          ]}
        />
      </div>
      {list.length === 0 ? (
        <EmptyState icon={<Search className="h-8 w-8" />} title="No tools match">
          Try a broader term or clear the module filter.
        </EmptyState>
      ) : (
        <div className="grid gap-3 pt-2 pb-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => {
            const m = MODULE_BY_ID[t.module];
            const a = ACCENTS[m.accent];
            const K = KIND_META[t.kind];
            return (
              <Link
                key={t.id}
                to={`/tools/${t.id}`}
                className={cn('group flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-lg', a.hover)}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('grid h-10 w-10 place-items-center rounded-xl', a.soft, a.text)}>
                    <K.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {K.label} · <span className={a.text}>{m.short}</span>
                  </span>
                </div>
                <div>
                  <h2 className="font-semibold tracking-tight">{t.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Container>
  );
}
