import { plain, type SearchItem } from '@/lib/search';
import { MODULES } from './modules';
import { TOOLS } from './tools';
import { loadCases, loadGlossary, loadModuleContent } from './loaders';
import { slugify } from './slug';

export const PAGES: SearchItem[] = [
  { kind: 'page', title: 'Home', subtitle: 'Dashboard and learning path', to: '/' },
  { kind: 'page', title: 'Learning path', subtitle: 'All modules in order', to: '/modules', keywords: 'modules learn course' },
  { kind: 'page', title: 'Clinical tools', subtitle: 'Calculators, pathways and interactives', to: '/tools', keywords: 'calculators scores' },
  { kind: 'page', title: 'Case simulator', subtitle: 'Branching clinical cases', to: '/cases', keywords: 'cases scenarios' },
  { kind: 'page', title: 'Quiz', subtitle: 'Board-style questions with explanations', to: '/assessment', keywords: 'questions mcq exam assessment test' },
  { kind: 'page', title: 'Flashcards', subtitle: 'Spaced-repetition review', to: '/flashcards', keywords: 'cards review spaced repetition' },
  { kind: 'page', title: 'Glossary', subtitle: 'Terms and abbreviations', to: '/glossary', keywords: 'definitions abbreviations' },
  { kind: 'page', title: 'References', subtitle: 'Guidelines and trials cited', to: '/references', keywords: 'sources evidence guidelines bibliography' },
  { kind: 'page', title: 'Settings', subtitle: 'Theme, units, backup progress', to: '/settings', keywords: 'dark mode SI units export import reset' },
];

/** Static part of the index (no extra downloads). */
export const BASE_INDEX: SearchItem[] = [
  ...PAGES,
  ...MODULES.map((m) => ({ kind: 'module' as const, title: m.title, subtitle: m.tagline, to: `/modules/${m.slug}`, keywords: m.short })),
  ...TOOLS.map((t) => ({ kind: 'tool' as const, title: t.title, subtitle: t.description, to: `/tools/${t.id}`, keywords: (t.keywords ?? []).join(' ') })),
];

/** Full index: adds module sections, glossary terms and cases (loaded lazily). */
export async function buildIndex(): Promise<SearchItem[]> {
  const [contents, glossary, cases] = await Promise.all([Promise.all(MODULES.map((m) => loadModuleContent(m.id))), loadGlossary(), loadCases()]);
  const sections = contents.flatMap((c, i) =>
    c.sections.map((s) => ({ kind: 'section' as const, title: s.title, subtitle: MODULES[i].title, to: `/modules/${MODULES[i].slug}#${s.id}` })),
  );
  const terms = glossary.map((g) => ({
    kind: 'term' as const,
    title: g.term,
    subtitle: plain(g.definition),
    to: `/glossary#${slugify(g.term)}`,
    keywords: (g.aka ?? []).join(' '),
  }));
  const caseItems = cases.map((c) => ({ kind: 'case' as const, title: c.title, subtitle: c.summary, to: `/cases/${c.id}` }));
  return [...BASE_INDEX, ...sections, ...terms, ...caseItems];
}
