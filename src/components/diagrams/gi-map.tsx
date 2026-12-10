import type { KeyboardEvent } from 'react';
import type { ModuleId } from '@/content/types';
import { MODULE_BY_ID } from '@/content/modules';
import { ACCENTS } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

type Organ = { id: string; d: string; kind: 'fill' | 'stroke'; width?: number; modules: ModuleId[] };

const ORGANS: Organ[] = [
  { id: 'colon', kind: 'stroke', width: 15, modules: ['lgib', 'ibd'], d: 'M92 318 C80 318 72 308 72 296 L74 248 C75 238 82 234 92 236 L230 228 C242 227 250 234 250 246 L250 292 C250 306 240 314 226 316 C206 318 196 328 186 336 C176 344 166 348 162 362' },
  { id: 'appendix', kind: 'stroke', width: 4, modules: [], d: 'M80 322 C78 334 84 342 90 338' },
  { id: 'smallbowel', kind: 'stroke', width: 8, modules: ['ibd'], d: 'M192 254 C210 262 216 274 204 282 C192 290 156 276 142 286 C130 295 146 306 168 302 C190 298 214 302 210 312 C204 322 150 312 120 314 C108 315 100 314 94 310' },
  { id: 'pancreas', kind: 'fill', modules: ['pancreatitis'], d: 'M128 196 C128 186 146 186 164 188 C186 190 206 182 226 176 C236 174 238 186 228 190 C208 199 186 203 166 205 C148 208 128 208 128 196 Z' },
  { id: 'duodenum', kind: 'stroke', width: 9, modules: ['ugib', 'pud'], d: 'M151 166 C130 166 118 176 118 194 C118 214 132 224 152 224 C164 224 172 220 180 212' },
  { id: 'stomach', kind: 'fill', modules: ['ugib', 'pud'], d: 'M172 90 C188 72 232 78 234 112 C236 152 208 178 170 178 C156 178 148 172 150 162 C174 160 194 148 196 124 C198 106 186 98 174 104 Z' },
  { id: 'esophagus', kind: 'stroke', width: 10, modules: ['ugib'], d: 'M160 0 C160 30 162 62 174 94' },
  { id: 'liver', kind: 'fill', modules: ['liver'], d: 'M40 104 C44 78 86 66 138 68 C170 69 196 76 204 88 C186 98 162 114 132 126 C104 138 70 148 52 138 C42 131 38 118 40 104 Z' },
  { id: 'bileduct', kind: 'stroke', width: 3.5, modules: ['biliary'], d: 'M114 150 C120 168 124 182 130 198' },
  { id: 'gallbladder', kind: 'fill', modules: ['biliary'], d: 'M100 128 C108 124 118 130 118 142 C118 154 112 162 104 160 C96 158 94 148 96 138 C97 133 98 130 100 128 Z' },
];

const HOTSPOTS: { id: ModuleId; x: number; y: number }[] = [
  { id: 'ugib', x: 162, y: 46 },
  { id: 'lgib', x: 252, y: 278 },
  { id: 'pud', x: 214, y: 128 },
  { id: 'biliary', x: 104, y: 146 },
  { id: 'pancreatitis', x: 200, y: 194 },
  { id: 'liver', x: 78, y: 100 },
  { id: 'ibd', x: 150, y: 290 },
];

export function GiMap({ selected, onSelect }: { selected: ModuleId; onSelect: (id: ModuleId) => void }) {
  const hex = ACCENTS[MODULE_BY_ID[selected].accent].hex;
  const key = (id: ModuleId) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };
  return (
    <svg viewBox="0 0 320 380" className="h-auto w-full max-w-[22rem]" role="group" aria-label="Digestive system map — choose a module">
      <path d="M58 6 C40 60 30 126 34 204 C38 284 62 350 104 378 L216 378 C258 350 282 284 286 204 C290 126 280 60 262 6 Z" className="fill-muted/60 stroke-border" strokeWidth="1.5" />
      {ORGANS.map((o) => {
        const on = o.modules.includes(selected);
        return (
          <path
            key={o.id}
            d={o.d}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={o.kind === 'stroke' ? o.width : 1.5}
            className={cn(
              'transition-[fill,stroke,opacity] duration-500',
              o.kind === 'fill' ? 'stroke-background' : 'fill-none',
              !on && (o.kind === 'fill' ? 'fill-slate-300 dark:fill-slate-600' : 'stroke-slate-300 dark:stroke-slate-600'),
              !on && 'opacity-80',
            )}
            style={on ? (o.kind === 'fill' ? { fill: hex } : { stroke: hex }) : undefined}
          />
        );
      })}
      {HOTSPOTS.map((h) => {
        const m = MODULE_BY_ID[h.id];
        const c = ACCENTS[m.accent].hex;
        const active = h.id === selected;
        return (
          <g
            key={h.id}
            role="button"
            tabIndex={0}
            aria-label={`Module ${m.order}: ${m.title}`}
            aria-pressed={active}
            onClick={() => onSelect(h.id)}
            onMouseEnter={() => onSelect(h.id)}
            onFocus={() => onSelect(h.id)}
            onKeyDown={key(h.id)}
            className="cursor-pointer outline-none [&:focus-visible>circle:nth-child(2)]:stroke-foreground"
          >
            {active && <circle cx={h.x} cy={h.y} r={17} fill={c} className="animate-pulse-soft" opacity={0.3} />}
            <circle cx={h.x} cy={h.y} r={active ? 12 : 10} fill={c} className="stroke-background transition-all" strokeWidth={2.5} />
            <text x={h.x} y={h.y + 4} textAnchor="middle" className="pointer-events-none fill-white text-[11px] font-bold">
              {m.order}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
