import type { SourceKind } from '@/content/types';

export const KIND_LABEL: Record<SourceKind, string> = {
  guideline: 'Guideline',
  consensus: 'Consensus',
  rct: 'Randomized trial',
  'meta-analysis': 'Meta-analysis',
  cohort: 'Cohort study',
  derivation: 'Score derivation',
  review: 'Review',
};
