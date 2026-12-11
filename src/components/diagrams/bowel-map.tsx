import { cn } from '@/lib/utils';

export type Segment = 'upper' | 'ileum' | 'cecum' | 'ascending' | 'transverse' | 'descending' | 'sigmoid' | 'rectum';

const PATHS: Record<Segment, string> = {
  upper: 'M150 8 Q150 24 158 30 Q182 40 176 58 Q170 70 150 66',
  ileum: 'M138 176 Q118 168 98 176 Q90 180 86 186',
  cecum: 'M74 178 Q70 200 84 206 Q96 206 92 190',
  ascending: 'M76 70 L76 178',
  transverse: 'M80 62 Q120 96 150 84 Q190 70 222 62',
  descending: 'M226 68 L226 170',
  sigmoid: 'M226 172 Q228 206 196 206 Q168 204 158 214',
  rectum: 'M154 216 L154 246',
};

const LABELS: Partial<Record<Segment, [number, number, string]>> = {
  ileum: [112, 160, 'terminal ileum'],
  ascending: [40, 130, 'ascending'],
  transverse: [128, 110, 'transverse'],
  descending: [234, 120, 'descending'],
  sigmoid: [180, 226, 'sigmoid'],
  rectum: [166, 240, 'rectum'],
  upper: [186, 30, 'upper GI'],
};

/** Schematic bowel; highlighted segments are filled with the accent color. */
export function BowelMap({ active, patchy = false, className }: { active: Segment[]; patchy?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 300 260" className={cn('h-auto w-full', className)} role="img" aria-label={`Bowel map highlighting: ${active.join(', ') || 'none'}`}>
      {(Object.keys(PATHS) as Segment[]).map((seg) => (
        <path key={seg} d={PATHS[seg]} className="fill-none stroke-muted" strokeWidth={seg === 'upper' ? 10 : 16} strokeLinecap="round" />
      ))}
      {active.map((seg) => (
        <path
          key={seg}
          d={PATHS[seg]}
          className="animate-fade-in fill-none stroke-violet-500"
          strokeWidth={seg === 'upper' ? 10 : 16}
          strokeLinecap="round"
          strokeDasharray={patchy && seg !== 'ileum' && seg !== 'upper' ? '14 10' : undefined}
        />
      ))}
      {(Object.entries(LABELS) as [Segment, [number, number, string]][]).map(([seg, [lx, ly, t]]) => (
        <text key={seg} x={lx} y={ly} className={cn('text-[10px]', active.includes(seg) ? 'fill-foreground font-semibold' : 'fill-muted-foreground')}>
          {t}
        </text>
      ))}
    </svg>
  );
}
