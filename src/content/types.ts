import type { AccentName } from '@/components/ui/styles';
import type { CalloutTone } from '@/components/ui/callout';

export type ModuleId = 'ugib' | 'lgib' | 'pud' | 'biliary' | 'pancreatitis' | 'liver' | 'ibd';

export type IconName = 'droplet' | 'droplets' | 'bug' | 'branch' | 'flame' | 'flask' | 'activity';

export interface ModuleMeta {
  id: ModuleId;
  /** URL slug (kept stable from v1 so old links keep working) */
  slug: string;
  order: number;
  title: string;
  short: string;
  tagline: string;
  accent: AccentName;
  icon: IconName;
  minutes: number;
  /** must equal the number of sections in the module content (checked by tests) */
  sectionCount: number;
  objectives: string[];
}

export type SourceKind = 'guideline' | 'consensus' | 'rct' | 'meta-analysis' | 'cohort' | 'derivation' | 'review';

export interface Source {
  id: string;
  /** short label used on citation chips, e.g. "ESGE 2026" */
  short: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi?: string;
  pmid?: string;
  url?: string;
  kind: SourceKind;
}

/**
 * Inline markup inside text: **bold**, and citations as [@id] or [@id1,id2].
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; tone: CalloutTone; title?: string; text: string }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'widget'; id: string }
  | { type: 'trials'; ids: string[] }
  | { type: 'reveal'; q: string; a: string }
  | { type: 'myths'; items: { myth: string; fact: string }[] }
  | { type: 'compare'; columns: { title: string; tone?: 'good' | 'bad' | 'neutral'; items: string[] }[] };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface ModuleContent {
  id: ModuleId;
  keyPoints: string[];
  sections: Section[];
}

export interface Trial {
  id: string;
  name: string;
  year: number;
  question: string;
  result: string;
  takeaway: string;
  source: string;
}

export interface Question {
  id: string;
  module: ModuleId;
  topic: string;
  difficulty: 1 | 2 | 3;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  sources: string[];
}

export interface Flashcard {
  id: string;
  module: ModuleId;
  front: string;
  back: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  module?: ModuleId;
  aka?: string[];
}

export interface CaseOption {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface CaseStage {
  title: string;
  narrative: string;
  data?: { label: string; value: string; flag?: 'high' | 'low' | 'critical' }[];
  question: string;
  options: CaseOption[];
  teaching: string;
  sources?: string[];
}

export interface CaseStudy {
  id: string;
  module: ModuleId;
  title: string;
  setting: string;
  summary: string;
  difficulty: 1 | 2 | 3;
  stages: CaseStage[];
  takeaways: string[];
}

export interface ToolMeta {
  id: string;
  title: string;
  module: ModuleId;
  kind: 'calculator' | 'pathway' | 'interactive' | 'reference';
  description: string;
  keywords?: string[];
}
