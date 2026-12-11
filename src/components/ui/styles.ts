import type { Tone } from '@/lib/calculators/types';
import { cn } from '@/lib/utils';

const variants = {
  primary: 'bg-primary text-primary-foreground shadow-sm shadow-primary/25 hover:brightness-110 active:brightness-95',
  secondary: 'bg-muted text-foreground hover:bg-muted/70',
  outline: 'border border-border bg-card hover:bg-muted',
  ghost: 'text-foreground hover:bg-muted',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
  success: 'bg-emerald-600 text-white hover:bg-emerald-500',
} as const;

const sizes = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
  icon: 'h-10 w-10',
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 select-none items-center justify-center rounded-xl font-medium whitespace-nowrap transition-[filter,background-color,color,box-shadow,transform] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );
}

export const TONES: Record<Tone, { text: string; soft: string; border: string; bar: string; dot: string }> = {
  low: {
    text: 'text-emerald-700 dark:text-emerald-300',
    soft: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    bar: 'bg-emerald-500',
    dot: 'bg-emerald-500',
  },
  moderate: {
    text: 'text-amber-800 dark:text-amber-300',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    bar: 'bg-amber-500',
    dot: 'bg-amber-500',
  },
  high: {
    text: 'text-orange-700 dark:text-orange-300',
    soft: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    bar: 'bg-orange-500',
    dot: 'bg-orange-500',
  },
  critical: {
    text: 'text-rose-700 dark:text-rose-300',
    soft: 'bg-rose-500/10',
    border: 'border-rose-500/35',
    bar: 'bg-rose-500',
    dot: 'bg-rose-500',
  },
  neutral: {
    text: 'text-slate-700 dark:text-slate-300',
    soft: 'bg-slate-500/10',
    border: 'border-slate-500/25',
    bar: 'bg-slate-500',
    dot: 'bg-slate-400',
  },
};

export type AccentName = 'rose' | 'orange' | 'amber' | 'lime' | 'teal' | 'sky' | 'violet';

export const ACCENTS: Record<
  AccentName,
  { text: string; soft: string; border: string; solid: string; gradient: string; ring: string; hex: string; hover: string }
> = {
  rose: {
    text: 'text-rose-700 dark:text-rose-400',
    soft: 'bg-rose-500/10',
    border: 'border-rose-500/25',
    solid: 'bg-rose-500',
    gradient: 'from-rose-500 to-pink-600',
    ring: 'ring-rose-500/40',
    hex: '#f43f5e',
    hover: 'hover:border-rose-500/50',
  },
  orange: {
    text: 'text-orange-700 dark:text-orange-400',
    soft: 'bg-orange-500/10',
    border: 'border-orange-500/25',
    solid: 'bg-orange-500',
    gradient: 'from-orange-500 to-red-500',
    ring: 'ring-orange-500/40',
    hex: '#f97316',
    hover: 'hover:border-orange-500/50',
  },
  amber: {
    text: 'text-amber-800 dark:text-amber-400',
    soft: 'bg-amber-500/10',
    border: 'border-amber-500/25',
    solid: 'bg-amber-500',
    gradient: 'from-amber-500 to-orange-500',
    ring: 'ring-amber-500/40',
    hex: '#f59e0b',
    hover: 'hover:border-amber-500/50',
  },
  lime: {
    text: 'text-lime-700 dark:text-lime-400',
    soft: 'bg-lime-500/10',
    border: 'border-lime-500/25',
    solid: 'bg-lime-500',
    gradient: 'from-lime-500 to-green-600',
    ring: 'ring-lime-500/40',
    hex: '#84cc16',
    hover: 'hover:border-lime-500/50',
  },
  teal: {
    text: 'text-teal-700 dark:text-teal-400',
    soft: 'bg-teal-500/10',
    border: 'border-teal-500/25',
    solid: 'bg-teal-500',
    gradient: 'from-teal-500 to-cyan-600',
    ring: 'ring-teal-500/40',
    hex: '#14b8a6',
    hover: 'hover:border-teal-500/50',
  },
  sky: {
    text: 'text-sky-700 dark:text-sky-400',
    soft: 'bg-sky-500/10',
    border: 'border-sky-500/25',
    solid: 'bg-sky-500',
    gradient: 'from-sky-500 to-blue-600',
    ring: 'ring-sky-500/40',
    hex: '#0ea5e9',
    hover: 'hover:border-sky-500/50',
  },
  violet: {
    text: 'text-violet-700 dark:text-violet-400',
    soft: 'bg-violet-500/10',
    border: 'border-violet-500/25',
    solid: 'bg-violet-500',
    gradient: 'from-violet-500 to-fuchsia-600',
    ring: 'ring-violet-500/40',
    hex: '#8b5cf6',
    hover: 'hover:border-violet-500/50',
  },
};

export const inputClass =
  'h-11 w-full rounded-xl border border-border bg-surface px-3 text-[15px] tabular shadow-inner shadow-black/[0.02] outline-none transition placeholder:text-muted-foreground/60 focus:border-ring focus:ring-4 focus:ring-ring/15';
