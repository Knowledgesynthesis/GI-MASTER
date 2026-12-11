import { data } from 'react-router';
import type { CaseStudy, ModuleContent, ModuleId } from './types';
import { MODULE_BY_SLUG } from './modules';

const MODULE_CONTENT: Record<ModuleId, () => Promise<{ default: ModuleContent }>> = {
  ugib: () => import('./modules/ugib'),
  lgib: () => import('./modules/lgib'),
  pud: () => import('./modules/pud'),
  biliary: () => import('./modules/biliary'),
  pancreatitis: () => import('./modules/pancreatitis'),
  liver: () => import('./modules/liver'),
  ibd: () => import('./modules/ibd'),
};

export const loadModuleContent = (id: ModuleId) => MODULE_CONTENT[id]().then((m) => m.default);

export async function moduleLoader({ params }: { params: { slug?: string } }) {
  const meta = params.slug ? MODULE_BY_SLUG[params.slug] : undefined;
  if (!meta) throw data('Module not found', { status: 404 });
  return { meta, content: await loadModuleContent(meta.id) };
}

export const loadQuestions = () => import('./questions').then((m) => m.QUESTIONS);
export const loadFlashcards = () => import('./flashcards').then((m) => m.FLASHCARDS);
export const loadGlossary = () => import('./glossary').then((m) => m.GLOSSARY);
export const loadCases = () => import('./cases').then((m) => m.CASES);

export async function caseLoader({ params }: { params: { id?: string } }) {
  const cases = await loadCases();
  const c = cases.find((x: CaseStudy) => x.id === params.id);
  if (!c) throw data('Case not found', { status: 404 });
  return c;
}
