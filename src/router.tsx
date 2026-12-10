import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router';
import { AppShell } from '@/components/layout/app-shell';
import { RouteError } from '@/components/layout/route-error';
import { PageSpinner } from '@/components/layout/page-spinner';
import { caseLoader, loadCases, loadFlashcards, loadGlossary, loadQuestions, moduleLoader } from '@/content/loaders';

const page = (loader: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await loader()).default });

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    ErrorBoundary: RouteError,
    HydrateFallback: PageSpinner,
    children: [
      { index: true, lazy: page(() => import('@/pages/home')) },
      { path: 'modules', lazy: page(() => import('@/pages/modules')) },
      { path: 'modules/:slug', loader: moduleLoader, lazy: page(() => import('@/pages/module')) },
      { path: 'tools', lazy: page(() => import('@/pages/tools')) },
      { path: 'tools/:id', lazy: page(() => import('@/pages/tool')) },
      { path: 'cases', loader: loadCases, lazy: page(() => import('@/pages/cases')) },
      { path: 'cases/:id', loader: caseLoader, lazy: page(() => import('@/pages/case')) },
      { path: 'assessment', loader: loadQuestions, lazy: page(() => import('@/pages/assessment')) },
      { path: 'flashcards', loader: loadFlashcards, lazy: page(() => import('@/pages/flashcards')) },
      { path: 'glossary', loader: loadGlossary, lazy: page(() => import('@/pages/glossary')) },
      { path: 'references', lazy: page(() => import('@/pages/references')) },
      { path: 'settings', lazy: page(() => import('@/pages/settings')) },
      { path: '*', lazy: page(() => import('@/pages/not-found')) },
    ],
  },
]);
