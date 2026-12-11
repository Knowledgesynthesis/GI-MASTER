import { nomogramLine } from '@/lib/calculators/liver';
import { clamp } from '@/lib/utils';

const W = 360;
const H = 240;
const PAD = { l: 44, r: 12, t: 12, b: 30 };
const YMIN = 3;
const YMAX = 1000;

const x = (h: number) => PAD.l + (clamp(h, 0, 24) / 24) * (W - PAD.l - PAD.r);
const y = (v: number) => {
  const t = (Math.log10(clamp(v, YMIN, YMAX)) - Math.log10(YMIN)) / (Math.log10(YMAX) - Math.log10(YMIN));
  return H - PAD.b - t * (H - PAD.t - PAD.b);
};

const line = (at4: number) =>
  Array.from({ length: 41 }, (_, i) => 4 + i * 0.5)
    .map((h, i) => `${i ? 'L' : 'M'}${x(h).toFixed(1)} ${y(nomogramLine(h, at4)).toFixed(1)}`)
    .join(' ');

/** Semi-log acetaminophen nomogram with the 150 treatment line and 300 high-risk line. */
export function ApapChart({ hours, level }: { hours?: number; level?: number }) {
  const show = hours !== undefined && level !== undefined && hours >= 0;
  const above150 = `${line(150)} L${x(24)} ${y(YMAX)} L${x(4)} ${y(YMAX)} Z`;
  return (
    <figure className="rounded-2xl border border-border bg-surface p-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Acetaminophen nomogram: concentration against hours since ingestion">
        <rect x={x(0)} y={PAD.t} width={x(4) - x(0)} height={H - PAD.t - PAD.b} className="fill-muted" opacity="0.7" />
        <text x={(x(0) + x(4)) / 2} y={PAD.t + 14} textAnchor="middle" className="fill-muted-foreground text-[9px]">
          too early
        </text>
        <path d={above150} className="fill-rose-500/10" />
        {[5, 10, 20, 50, 100, 200, 500, 1000].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="stroke-border" strokeWidth="1" />
            <text x={PAD.l - 6} y={y(v) + 3} textAnchor="end" className="fill-muted-foreground text-[9px] tabular">
              {v}
            </text>
          </g>
        ))}
        {[0, 4, 8, 12, 16, 20, 24].map((h) => (
          <text key={h} x={x(h)} y={H - PAD.b + 14} textAnchor="middle" className="fill-muted-foreground text-[9px] tabular">
            {h}
          </text>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 3} textAnchor="middle" className="fill-muted-foreground text-[9px]">
          hours since ingestion
        </text>
        <text x={10} y={(H - PAD.b + PAD.t) / 2} transform={`rotate(-90 10 ${(H - PAD.b + PAD.t) / 2})`} textAnchor="middle" className="fill-muted-foreground text-[9px]">
          µg/mL (log)
        </text>
        <path d={line(300)} className="fill-none stroke-rose-700 dark:stroke-rose-400" strokeWidth="2" strokeDasharray="5 4" />
        <path d={line(150)} className="fill-none stroke-rose-500" strokeWidth="2.5" />
        <text x={x(4.4)} y={y(300) - 5} className="fill-rose-700 text-[9px] font-semibold dark:fill-rose-400">
          300 high-risk
        </text>
        <text x={x(4.4)} y={y(150) + 12} className="fill-rose-600 text-[9px] font-semibold">
          150 treatment line
        </text>
        {show && (
          <g>
            <circle cx={x(hours)} cy={y(level)} r="9" className="animate-pulse-soft fill-primary/25" />
            <circle cx={x(hours)} cy={y(level)} r="5" className="fill-primary stroke-card" strokeWidth="2" />
          </g>
        )}
      </svg>
    </figure>
  );
}
