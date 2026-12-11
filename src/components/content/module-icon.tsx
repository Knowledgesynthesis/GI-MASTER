import { Activity, Bug, Droplet, Droplets, Flame, FlaskConical, GitBranch, type LucideProps } from 'lucide-react';
import type { IconName } from '@/content/types';

const ICONS = {
  droplet: Droplet,
  droplets: Droplets,
  bug: Bug,
  branch: GitBranch,
  flame: Flame,
  flask: FlaskConical,
  activity: Activity,
} satisfies Record<IconName, unknown>;

export function ModuleIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden {...props} />;
}
