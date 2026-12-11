import { Calculator, GitFork, MousePointerClick, TableProperties } from 'lucide-react';
import type { ToolMeta } from '@/content/types';

export const KIND_META: Record<ToolMeta['kind'], { label: string; icon: typeof Calculator }> = {
  calculator: { label: 'Calculator', icon: Calculator },
  pathway: { label: 'Pathway', icon: GitFork },
  interactive: { label: 'Interactive', icon: MousePointerClick },
  reference: { label: 'Reference', icon: TableProperties },
};
