import type { KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

export interface StoneSite {
  id: string;
  x: number;
  y: number;
  label: string;
}

/** Schematic hepatobiliary anatomy with selectable stone positions. */
export function BiliaryAnatomy({ sites, selected, onSelect }: { sites: StoneSite[]; selected: string; onSelect: (id: string) => void }) {
  const key = (id: string) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };
  const active = sites.find((s) => s.id === selected);
  return (
    <svg viewBox="0 0 360 300" className="h-auto w-full" role="group" aria-label="Biliary anatomy — select a stone position">
      {/* liver */}
      <path d="M14 34 Q40 8 140 14 Q230 18 262 40 Q280 60 250 84 Q205 112 150 104 Q95 98 60 112 Q22 118 14 84 Z" className="fill-[#b9654f]/80 dark:fill-[#a65844]/70" />
      <text x="70" y="52" className="fill-white/90 text-[13px] font-semibold">Liver</text>
      {/* hepatic ducts */}
      <path d="M118 78 Q140 92 164 100 M214 76 Q190 92 166 100" className="stroke-[#3f8f3a]" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* common hepatic + CBD */}
      <path d="M165 100 L166 128 Q170 180 188 228" className="stroke-[#3f8f3a]" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* gallbladder */}
      <path d="M128 122 Q112 112 96 124 Q62 150 58 186 Q58 206 78 204 Q104 200 120 168 Q132 144 128 122 Z" className="fill-[#7cb65a]/90 dark:fill-[#6aa64c]/80" />
      <text x="62" y="222" className="fill-foreground/70 text-[11px]">Gallbladder</text>
      {/* cystic duct */}
      <path d="M128 122 Q146 116 165 124" className="stroke-[#3f8f3a]" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* duodenum */}
      <path d="M262 140 Q214 142 198 172 Q176 214 196 248 Q218 280 278 266" className="stroke-[#e8a598] dark:stroke-[#b9786d]" strokeWidth="24" fill="none" strokeLinecap="round" />
      <text x="214" y="292" className="fill-foreground/70 text-[11px]">Duodenum</text>
      {/* pancreas */}
      <path d="M206 226 Q214 200 246 196 Q290 186 336 160 Q348 168 338 182 Q300 214 254 228 Q226 240 206 226 Z" className="fill-[#f2c879]/90 dark:fill-[#d9ad5d]/80" />
      <path d="M332 170 Q290 200 250 214 Q222 222 192 232" className="stroke-[#c48a2c]" strokeWidth="2" fill="none" strokeDasharray="4 3" />
      <text x="282" y="222" className="fill-foreground/70 text-[11px]">Pancreas</text>
      {/* ampulla */}
      <circle cx="190" cy="232" r="4" className="fill-[#7a3b2e]" />
      {/* small bowel (terminal ileum) */}
      <path d="M300 250 Q330 238 344 258 Q354 282 326 288 Q300 292 292 276" className="stroke-[#e8a598] dark:stroke-[#b9786d]" strokeWidth="14" fill="none" strokeLinecap="round" />
      <text x="292" y="246" className="fill-foreground/70 text-[10px]">Ileum</text>
      {sites.map((s) => {
        const on = s.id === selected;
        return (
          <g
            key={s.id}
            role="button"
            tabIndex={0}
            aria-label={s.label}
            aria-pressed={on}
            onClick={() => onSelect(s.id)}
            onKeyDown={key(s.id)}
            className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-[var(--color-ring)]"
          >
            <circle cx={s.x} cy={s.y} r="13" className={cn('fill-transparent stroke-transparent', on && 'animate-pulse-soft')} strokeWidth="3" />
            <circle cx={s.x} cy={s.y} r={on ? 8 : 6.5} className={cn('stroke-white transition-all', on ? 'fill-[#1f2937] dark:fill-[#f8fafc]' : 'fill-[#4b5563]')} strokeWidth="2" />
            {on && <circle cx={s.x} cy={s.y} r="12" className="fill-none stroke-[var(--color-primary)]" strokeWidth="2.5" />}
          </g>
        );
      })}
      {active && (
        <text x="12" y="290" className="fill-foreground text-[12px] font-semibold">
          ● {active.label}
        </text>
      )}
    </svg>
  );
}
