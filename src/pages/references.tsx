import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { SOURCES, pubmedSearchUrl, sourceUrl } from '@/content/sources';
import type { Source, SourceKind } from '@/content/types';
import { Container, EmptyState, PageHeader } from '@/components/ui/page';
import { FilterChips } from '@/components/ui/chips';
import { inputClass } from '@/components/ui/styles';
import { KIND_LABEL } from '@/components/content/kind-label';
import { normalize } from '@/lib/search';
import { cn } from '@/lib/utils';

type Group = 'guidance' | 'trials' | 'evidence' | 'scores';
const GROUPS: { id: Group; label: string; kinds: SourceKind[] }[] = [
  { id: 'guidance', label: 'Guidelines & consensus', kinds: ['guideline', 'consensus'] },
  { id: 'trials', label: 'Randomized trials', kinds: ['rct'] },
  { id: 'evidence', label: 'Meta-analyses & reviews', kinds: ['meta-analysis', 'review', 'cohort'] },
  { id: 'scores', label: 'Score derivations', kinds: ['derivation'] },
];

const ALL = Object.values(SOURCES).sort((a, b) => b.year - a.year || a.short.localeCompare(b.short));

export default function ReferencesPage() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<Group | 'all'>('all');
  const list = useMemo(() => {
    const tokens = normalize(q).split(' ').filter(Boolean);
    return ALL.filter((s) => group === 'all' || GROUPS.find((g) => g.id === group)!.kinds.includes(s.kind)).filter((s) => {
      if (!tokens.length) return true;
      const hay = normalize(`${s.short} ${s.title} ${s.authors} ${s.journal} ${s.year}`);
      return tokens.every((t) => hay.includes(t));
    });
  }, [q, group]);
  const recent = ALL.filter((s) => s.year >= 2023).length;

  return (
    <Container className="pb-12">
      <title>References · GI Master</title>
      <PageHeader
        eyebrow="Evidence base"
        title="References"
        description={`${ALL.length} sources — ${recent} published 2023 or later. Every DOI is checked against Crossref, and every citation chip in the app resolves to one of these entries.`}
      />
      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">Search references</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, author, journal or year" className={cn(inputClass, 'pl-9')} />
        </label>
        <FilterChips
          label="Source type"
          value={group}
          onChange={setGroup}
          options={[
            { value: 'all', label: 'All', count: ALL.length },
            ...GROUPS.map((g) => ({ value: g.id, label: g.label, count: ALL.filter((s) => g.kinds.includes(s.kind)).length })),
          ]}
        />
      </div>
      {list.length === 0 ? (
        <EmptyState icon={<Search className="h-8 w-8" />} title="No references match" />
      ) : (
        <ul className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {list.map((s) => (
            <RefRow key={s.id} s={s} />
          ))}
        </ul>
      )}
    </Container>
  );
}

function RefRow({ s }: { s: Source }) {
  const url = sourceUrl(s);
  return (
    <li id={s.id} className="flex flex-col gap-1 px-4 py-3.5 target:bg-primary/[0.06] sm:flex-row sm:gap-4">
      <div className="w-36 shrink-0">
        <p className="font-semibold">{s.short}</p>
        <p className="text-xs text-muted-foreground">{KIND_LABEL[s.kind]}</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="leading-snug">{s.title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {s.authors} <span className="italic">{s.journal}</span>
        </p>
        <div className="mt-1.5 flex flex-wrap gap-3 text-sm">
          {url && (
            <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-link hover:underline">
              {s.doi ? `doi:${s.doi}` : 'Open'} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}
          <a href={pubmedSearchUrl(s)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-link hover:underline">
            PubMed <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </li>
  );
}
