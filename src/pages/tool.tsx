import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { MODULE_BY_ID } from '@/content/modules';
import { TOOL_BY_ID, isToolId, toolsFor } from '@/content/tools';
import { Container } from '@/components/ui/page';
import { ACCENTS } from '@/components/ui/styles';
import { Widget } from '@/components/widgets/registry';
import { KIND_META } from '@/components/tools/kind-meta';
import { cn } from '@/lib/utils';
import NotFound from './not-found';

export default function ToolPage() {
  const { id = '' } = useParams();
  if (!isToolId(id)) return <NotFound />;
  const tool = TOOL_BY_ID[id];
  const m = MODULE_BY_ID[tool.module];
  const a = ACCENTS[m.accent];
  const K = KIND_META[tool.kind];
  const others = toolsFor(m.id).filter((t) => t.id !== id);

  return (
    <Container className="pb-12">
      <title>{`${tool.title} · GI Master`}</title>
      <nav className="flex items-center gap-2 pt-6 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <Link to="/tools" className="inline-flex items-center gap-1 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Tools
        </Link>
        <span aria-hidden>/</span>
        <Link to={`/tools?module=${m.id}`} className={cn('font-medium hover:underline', a.text)}>
          {m.title}
        </Link>
      </nav>
      <header className="animate-fade-up flex flex-col gap-3 pt-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <span className={cn('grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-sm', a.gradient)}>
            <K.icon className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">{K.label}</p>
            <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{tool.title}</h1>
            <p className="mt-1 max-w-2xl text-[15px] text-muted-foreground">{tool.description}</p>
          </div>
        </div>
        <Link to={`/modules/${m.slug}`} className={cn('inline-flex items-center gap-1.5 text-sm font-medium', a.text)}>
          <BookOpen className="h-4 w-4" /> Learn it in {m.short}
        </Link>
      </header>
      <div className="rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-6">
        <Widget id={id} />
      </div>
      {others.length > 0 && (
        <section className="mt-10" aria-labelledby="more-tools">
          <h2 id="more-tools" className="mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            More {m.short} tools
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((t) => (
              <Link key={t.id} to={`/tools/${t.id}`} className={cn('group flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium transition', a.hover)}>
                {t.title}
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
