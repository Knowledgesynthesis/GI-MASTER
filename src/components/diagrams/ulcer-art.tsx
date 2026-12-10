import { useId } from 'react';
import { cn } from '@/lib/utils';

export type ForrestKind = 'Ia' | 'Ib' | 'IIa' | 'IIb' | 'IIc' | 'III';

/** Stylized endoscopic view of an ulcer for each Forrest class. */
export function UlcerArt({ kind, className }: { kind: ForrestKind; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 100 100" className={cn('shrink-0', className)} role="img" aria-label={`Forrest ${kind} ulcer illustration`}>
      <defs>
        <radialGradient id={`muc-${id}`} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#f7c6bd" />
          <stop offset="70%" stopColor="#e9958a" />
          <stop offset="100%" stopColor="#b85d55" />
        </radialGradient>
        <radialGradient id={`base-${id}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff7e6" />
          <stop offset="100%" stopColor="#e9d3a8" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill={`url(#muc-${id})`} />
      <ellipse cx="50" cy="56" rx="27" ry="20" fill="#c9776e" />
      <ellipse cx="50" cy="55" rx="23" ry="16.5" fill={`url(#base-${id})`} />
      {kind === 'Ia' && (
        <g>
          <circle cx="50" cy="55" r="4" fill="#a3161a" />
          <path d="M50 52 C 46 40, 40 30, 30 22" stroke="#d61f26" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M50 52 C 52 38, 56 28, 64 18" stroke="#e5383b" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M50 52 C 49 42, 49 32, 50 16" stroke="#c1121f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="29" cy="21" r="2.4" fill="#d61f26" />
          <circle cx="65" cy="17" r="2.2" fill="#e5383b" />
        </g>
      )}
      {kind === 'Ib' && (
        <g>
          <path d="M40 52 q10 -6 20 0 q-4 10 -10 18 q-6 -8 -10 -18z" fill="#c1121f" opacity="0.9" />
          <path d="M48 66 q2 6 1 12" stroke="#c1121f" strokeWidth="3" strokeLinecap="round" />
          <circle cx="49" cy="80" r="2.6" fill="#c1121f" />
        </g>
      )}
      {kind === 'IIa' && (
        <g>
          <ellipse cx="50" cy="55" rx="6" ry="5" fill="#7b1e3a" />
          <ellipse cx="48.5" cy="53.3" rx="2" ry="1.4" fill="#e9a6b8" opacity="0.8" />
        </g>
      )}
      {kind === 'IIb' && (
        <path d="M34 50 q6 -10 18 -6 q12 -4 15 8 q4 10 -6 15 q-8 6 -18 2 q-12 -4 -9 -19z" fill="#5c0f14" />
      )}
      {kind === 'IIc' && (
        <g fill="#4a2c2a" opacity="0.85">
          <ellipse cx="46" cy="55" rx="4" ry="2.6" />
          <ellipse cx="56" cy="58" rx="2.6" ry="1.8" />
        </g>
      )}
    </svg>
  );
}
