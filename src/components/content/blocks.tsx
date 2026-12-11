import { Link } from 'react-router';
import { Maximize2 } from 'lucide-react';
import type { Block } from '@/content/types';
import { TOOL_BY_ID, isToolId } from '@/content/tools';
import { Callout } from '@/components/ui/callout';
import { Reveal } from '@/components/ui/reveal';
import { Widget } from '@/components/widgets/registry';
import { cn } from '@/lib/utils';
import { RichText } from './rich-text';
import { TrialCards } from './trial-card';
import { MythCards } from './myths';

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

const COMPARE_TONE = {
  good: 'border-emerald-500/30 bg-emerald-500/[0.05]',
  bad: 'border-rose-500/30 bg-rose-500/[0.05]',
  neutral: 'border-border bg-card',
} as const;

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case 'p':
      return (
        <p className="text-[15.5px] leading-[1.75] text-pretty text-foreground/90">
          <RichText text={b.text} />
        </p>
      );
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul';
      return (
        <Tag className={cn('space-y-2 pl-1 text-[15.5px] leading-relaxed text-foreground/90', b.ordered ? 'counter-reset' : '')}>
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              {b.ordered ? (
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-link tabular">
                  {i + 1}
                </span>
              ) : (
                <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
              )}
              <span className="min-w-0">
                <RichText text={it} />
              </span>
            </li>
          ))}
        </Tag>
      );
    }
    case 'callout':
      return (
        <Callout tone={b.tone} title={b.title}>
          <RichText text={b.text} />
        </Callout>
      );
    case 'table':
      return (
        <figure className="overflow-hidden rounded-2xl border border-border">
          {b.caption && <figcaption className="border-b border-border bg-muted/50 px-4 py-2.5 text-sm font-semibold">{b.caption}</figcaption>}
          <div className="scrollbar-thin overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-muted/30">
                  {b.head.map((h, i) => (
                    <th key={i} scope="col" className="px-4 py-2.5 font-semibold text-muted-foreground">
                      <RichText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-border align-top">
                    {r.map((c, j) => (
                      <td key={j} className={cn('px-4 py-2.5 leading-relaxed', j === 0 && 'font-medium')}>
                        <RichText text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
    case 'steps':
      return (
        <ol className="relative space-y-4 border-l-2 border-primary/20 pl-6">
          {b.items.map((s, i) => (
            <li key={i} className="relative">
              <span className="absolute top-0 -left-[2.15rem] grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground ring-4 ring-background tabular">
                {i + 1}
              </span>
              <p className="font-semibold">{s.title}</p>
              <p className="mt-0.5 text-[15px] leading-relaxed text-foreground/85">
                <RichText text={s.text} />
              </p>
            </li>
          ))}
        </ol>
      );
    case 'widget': {
      const meta = isToolId(b.id) ? TOOL_BY_ID[b.id] : undefined;
      return (
        <div className="rounded-3xl border border-primary/20 bg-gradient-to-b from-primary/[0.05] to-transparent p-1">
          <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
            <p className="text-xs font-semibold tracking-wide text-link uppercase">Interactive · {meta?.title ?? b.id}</p>
            {meta && (
              <Link to={`/tools/${b.id}`} className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden /> Full screen
              </Link>
            )}
          </div>
          <div className="rounded-[1.25rem] bg-card p-4 ring-1 ring-border sm:p-5">
            <Widget id={b.id} />
          </div>
        </div>
      );
    }
    case 'trials':
      return <TrialCards ids={b.ids} />;
    case 'reveal':
      return <Reveal question={<RichText text={b.q} />} answer={<RichText text={b.a} />} />;
    case 'myths':
      return <MythCards items={b.items} />;
    case 'compare':
      return (
        <div className={cn('grid gap-3', b.columns.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2')}>
          {b.columns.map((c, i) => (
            <div key={i} className={cn('rounded-2xl border p-4', COMPARE_TONE[c.tone ?? 'neutral'])}>
              <p className="font-semibold">{c.title}</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-foreground/90">
                {c.items.map((it, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-foreground/50" aria-hidden />
                    <span>
                      <RichText text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
  }
}
