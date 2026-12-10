import type { ComponentProps } from 'react';
import type { Tone } from '@/lib/calculators/types';
import { cn } from '@/lib/utils';
import { TONES } from './styles';

export function Badge({ tone = 'neutral', className, ...props }: ComponentProps<'span'> & { tone?: Tone | 'primary' }) {
  const t =
    tone === 'primary'
      ? 'bg-primary/10 text-link border-primary/25'
      : cn(TONES[tone].soft, TONES[tone].text, TONES[tone].border);
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap', t, className)}
      {...props}
    />
  );
}
