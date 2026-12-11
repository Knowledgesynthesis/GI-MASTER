import { useMemo, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { Search } from 'lucide-react';
import type { GlossaryTerm, ModuleId } from '@/content/types';
import { MODULES, MODULE_BY_ID } from '@/content/modules';
import { slugify } from '@/content/slug';
import { Container, EmptyState, PageHeader } from '@/components/ui/page';
import { FilterChips } from '@/components/ui/chips';
import { ACCENTS, inputClass } from '@/components/ui/styles';
import { RichText } from '@/components/content/rich-text';
import { normalize, plain } from '@/lib/search';
import { cn } from '@/lib/utils';

const letterOf = (t: string) => {
  const c = normalize(t).charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
};

export default function GlossaryPage() {
  const terms = useLoaderData() as GlossaryTerm[];
  const [q, setQ] = useState('');
  const [mod, setMod] = useState<ModuleId | 'all'>('all');

  const sorted = useMemo(() => [...terms].sort((a, b) => normalize(a.term).localeCompare(normalize(b.term))), [terms]);
  const list = useMemo(() => {
    const tokens = normalize(q).split(' ').filter(Boolean);
    return sorted
      .filter((t) => mod === 'all' || t.module === mod)
      .filter((t) => {
        if (!tokens.length) return true;
        const hay = normalize(`${t.term} ${(t.aka ?? []).join(' ')} ${plain(t.definition)}`);
        return tokens.every((x) => hay.includes(x));
      });
  }, [sorted, q, mod]);

  const groups = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const t of list) {
      const l = letterOf(t.term);
      map.set(l, [...(map.get(l) ?? []), t]);
    }
    return [...map.entries()];
  }, [list]);

  return (
    <Container className="pb-12">
      <title>Glossary · GI Master</title>
      <PageHeader eyebrow="Reference" title="Glossary" description={`${terms.length} terms, abbreviations and eponyms — each defined the way you will use it at the bedside.`} />
      <div className="sticky top-16 z-20 -mx-4 space-y-3 bg-background/90 px-4 py-3 backdrop-blur-lg sm:mx-0 sm:px-0">
        <label className="relative block">
          <span className="sr-only">Search glossary</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms and definitions" className={cn(inputClass, 'pl-9')} />
        </label>
        <FilterChips
          label="Module"
          value={mod}
          onChange={setMod}
          options={[{ value: 'all', label: 'All' }, ...MODULES.map((m) => ({ value: m.id, label: m.short, dot: ACCENTS[m.accent].hex }))]}
        />
        {groups.length > 1 && (
          <nav aria-label="Letters" className="scrollbar-thin flex gap-1 overflow-x-auto text-sm">
            {groups.map(([l]) => (
              <a key={l} href={`#letter-${l}`} className="grid h-7 min-w-7 place-items-center rounded-md font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
                {l}
              </a>
            ))}
          </nav>
        )}
      </div>
      {list.length === 0 ? (
        <EmptyState icon={<Search className="h-8 w-8" />} title="No terms match" />
      ) : (
        <div className="mt-4 space-y-8">
          {groups.map(([letter, items]) => (
            <section key={letter} id={`letter-${letter}`} className="scroll-mt-48" aria-label={letter}>
              <h2 className="mb-2 text-2xl font-bold text-muted-foreground/50">{letter}</h2>
              <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {items.map((t) => {
                  const m = t.module ? MODULE_BY_ID[t.module] : undefined;
                  return (
                    <div key={t.term} id={slugify(t.term)} className="scroll-mt-48 px-4 py-3.5 target:bg-primary/[0.07]">
                      <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="font-semibold">{t.term}</span>
                        {t.aka?.length ? <span className="text-sm text-muted-foreground">({t.aka.join(', ')})</span> : null}
                        {m && (
                          <Link to={`/modules/${m.slug}`} className={cn('ml-auto text-xs font-medium', ACCENTS[m.accent].text)}>
                            {m.short}
                          </Link>
                        )}
                      </dt>
                      <dd className="mt-1 text-[15px] leading-relaxed text-foreground/85">
                        <RichText text={t.definition} />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      )}
    </Container>
  );
}
