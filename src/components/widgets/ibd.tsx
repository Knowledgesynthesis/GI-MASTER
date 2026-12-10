import { useState } from 'react';
import { calprotectin, oxfordDay3, trueloveWitts } from '@/lib/calculators/ibd';
import { lab, labToCanonical } from '@/lib/units';
import { cn, parseNum } from '@/lib/utils';
import { CheckRow, LabField, NumberField, Tabs } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { Badge } from '@/components/ui/badge';
import { RichText } from '@/components/content/rich-text';
import { BowelMap, type Segment } from '@/components/diagrams/bowel-map';
import { SORTS } from '@/content/interactives';
import { CalcShell, FieldGrid, SourceLine, SubHeading, UnitToggle } from './kit';
import { SortingGame } from './generic';

export function UcVsCd() {
  return <SortingGame game={SORTS['uc-vs-cd']} />;
}

export function EimSort() {
  return <SortingGame game={SORTS['eim-sort']} />;
}

/* ───────────── Montreal map ───────────── */

const MONTREAL: { id: string; disease: 'UC' | 'CD'; code: string; name: string; segs: Segment[]; text: string; patchy?: boolean }[] = [
  { id: 'E1', disease: 'UC', code: 'E1', name: 'Ulcerative proctitis', segs: ['rectum'], text: 'Rectum only. First-line: mesalamine suppositories (more effective than oral therapy alone).' },
  { id: 'E2', disease: 'UC', code: 'E2', name: 'Left-sided colitis', segs: ['rectum', 'sigmoid', 'descending'], text: 'Up to the splenic flexure. Mild–moderate: oral + rectal mesalamine combined.' },
  { id: 'E3', disease: 'UC', code: 'E3', name: 'Extensive colitis', segs: ['rectum', 'sigmoid', 'descending', 'transverse', 'ascending', 'cecum'], text: 'Beyond the splenic flexure. Highest colectomy and cancer risk; surveillance colonoscopy from 8 years after onset.' },
  { id: 'L1', disease: 'CD', code: 'L1', name: 'Ileal', segs: ['ileum'], text: 'Terminal ileum ± limited cecal disease. Watch for strictures, B12 and bile-acid malabsorption.' },
  { id: 'L2', disease: 'CD', code: 'L2', name: 'Colonic', segs: ['transverse', 'sigmoid'], patchy: true, text: 'Colon only, often with skip lesions and rectal sparing. Colonic Crohn’s carries a cancer risk similar to UC of the same extent.' },
  { id: 'L3', disease: 'CD', code: 'L3', name: 'Ileocolonic', segs: ['ileum', 'cecum', 'ascending', 'sigmoid'], patchy: true, text: 'The most common pattern. Ileocecal resection may be a reasonable first-line option for limited, non-responding ileocecal disease.' },
  { id: 'L4', disease: 'CD', code: 'L4', name: 'Upper GI modifier', segs: ['upper'], text: 'Proximal disease added to any location (e.g., L3 + L4). Behavior is coded separately: B1 inflammatory, B2 stricturing, B3 penetrating, “p” for perianal.' },
];

export function MontrealMap() {
  const [sel, setSel] = useState('E2');
  const m = MONTREAL.find((x) => x.id === sel)!;
  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-3">
        {(['UC', 'CD'] as const).map((d) => (
          <div key={d}>
            <p className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{d === 'UC' ? 'Ulcerative colitis — extent' : 'Crohn’s disease — location'}</p>
            <div className="flex flex-wrap gap-1.5">
              {MONTREAL.filter((x) => x.disease === d).map((x) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setSel(x.id)}
                  aria-pressed={sel === x.id}
                  className={cn('rounded-xl border px-3 py-1.5 text-sm font-semibold transition', sel === x.id ? 'border-violet-500 bg-violet-500 text-white' : 'border-border hover:bg-muted')}
                >
                  {x.code} <span className="font-normal opacity-80">{x.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div key={m.id} className="animate-fade-up rounded-2xl bg-muted/50 p-4 text-[15px] leading-relaxed">
          <p className="font-bold">
            {m.code} · {m.name}
          </p>
          <p className="mt-1">{m.text}</p>
        </div>
      </div>
      <BowelMap active={m.segs} patchy={m.patchy} className="max-h-80" />
    </div>
  );
}

/* ───────────── ASUC ───────────── */

export function AsucCalc() {
  const [tab, setTab] = useState<'admit' | 'day3'>('admit');
  const [s, setS] = useState({ stools: '', hr: '', temp: '', hb: lab(), esr: false });
  const [d3, setD3] = useState({ stools: '', crp: '' });
  const stools = parseNum(s.stools);
  const hr = parseNum(s.hr);
  const temp = parseNum(s.temp);
  const hb = labToCanonical('hemoglobin', s.hb);
  const tw = stools !== undefined && hr !== undefined && temp !== undefined && hb !== undefined ? trueloveWitts({ bloodyStools: stools, hr, tempC: temp, hb, esrOrCrpHigh: s.esr }) : undefined;
  const st3 = parseNum(d3.stools);
  const crp = parseNum(d3.crp);
  const ox = st3 !== undefined && crp !== undefined ? oxfordDay3(st3, crp) : undefined;
  return (
    <div className="space-y-4">
      <Tabs label="ASUC stage" value={tab} onChange={setTab} items={[{ value: 'admit', label: 'Day 0: Truelove & Witts' }, { value: 'day3', label: 'Day 3: Oxford criteria' }]} />
      {tab === 'admit' ? (
        <CalcShell
          inputs={
            <>
              <div className="flex justify-end">
                <UnitToggle />
              </div>
              <FieldGrid>
                <NumberField label="Bloody stools" unit="per day" value={s.stools} onChange={(v) => setS((p) => ({ ...p, stools: v }))} min={0} max={40} />
                <NumberField label="Heart rate" unit="bpm" value={s.hr} onChange={(v) => setS((p) => ({ ...p, hr: v }))} min={30} max={220} hint=">90" />
                <NumberField label="Temperature" unit="°C" value={s.temp} onChange={(v) => setS((p) => ({ ...p, temp: v }))} min={33} max={43} hint=">37.8" />
                <LabField label="Hemoglobin" labKey="hemoglobin" value={s.hb} onChange={(v) => setS((p) => ({ ...p, hb: v }))} min={3} max={22} hint="<10.5 g/dL" />
              </FieldGrid>
              <CheckRow checked={s.esr} onChange={(v) => setS((p) => ({ ...p, esr: v }))} label="ESR >30 mm/h (or CRP >30 mg/L)" />
            </>
          }
          result={
            <ResultPanel
              title="Truelove & Witts"
              ready={!!tw}
              tone={tw?.tone ?? 'neutral'}
              score={tw?.severity}
              label={tw && `${tw.systemicCount} systemic sign${tw.systemicCount === 1 ? '' : 's'}`}
              detail={tw?.detail}
            />
          }
          footer={<SourceLine text="ASUC: ≥6 bloody stools/day plus ≥1 systemic sign. IV methylprednisolone 60 mg/day (or hydrocortisone 100 mg four times daily); VTE prophylaxis. [@truelove1955,acg2025uc]" />}
        />
      ) : (
        <CalcShell
          inputs={
            <FieldGrid>
              <NumberField label="Stools on day 3" unit="per day" value={d3.stools} onChange={(v) => setD3((p) => ({ ...p, stools: v }))} min={0} max={40} />
              <NumberField label="CRP on day 3" unit="mg/L" value={d3.crp} onChange={(v) => setD3((p) => ({ ...p, crp: v }))} min={0} max={500} />
            </FieldGrid>
          }
          result={
            <ResultPanel
              title="Oxford (Travis) day-3 criteria"
              ready={!!ox}
              tone={ox?.highRisk ? 'critical' : 'low'}
              score={ox ? (ox.highRisk ? 'Steroid failure likely' : 'Responding') : undefined}
              label={ox && '>8 stools, or 3–8 stools + CRP >45 mg/L'}
              detail={ox?.detail}
            />
          }
          footer={<SourceLine text="Rescue with infliximab or ciclosporin by day 3–5 (equivalent in CONSTRUCT); colectomy if no response. [@travis1996,construct2016,acg2025uc]" />}
        />
      )}
    </div>
  );
}

/* ───────────── Therapy positioning ───────────── */

const UC_TIERS = {
  naive: [
    { tier: 'Higher efficacy', tone: 'low' as const, drugs: ['Infliximab', 'Vedolizumab', 'Ozanimod', 'Etrasimod', 'Upadacitinib*', 'Risankizumab', 'Guselkumab'] },
    { tier: 'Intermediate', tone: 'moderate' as const, drugs: ['Golimumab', 'Ustekinumab', 'Tofacitinib*', 'Mirikizumab', 'Filgotinib (not US)'] },
    { tier: 'Lower', tone: 'high' as const, drugs: ['Adalimumab'] },
  ],
  exposed: [
    { tier: 'Higher efficacy', tone: 'low' as const, drugs: ['Tofacitinib', 'Upadacitinib', 'Ustekinumab'] },
    { tier: 'Intermediate', tone: 'moderate' as const, drugs: ['Mirikizumab', 'Risankizumab', 'Guselkumab', 'Filgotinib (not US)'] },
    { tier: 'Lower', tone: 'high' as const, drugs: ['Adalimumab', 'Vedolizumab', 'Ozanimod', 'Etrasimod'] },
  ],
};

export function IbdTherapy() {
  const [tab, setTab] = useState<'uc' | 'cd'>('uc');
  const [exp, setExp] = useState<'naive' | 'exposed'>('naive');
  return (
    <div className="space-y-4">
      <Tabs label="Disease" value={tab} onChange={setTab} items={[{ value: 'uc', label: 'Ulcerative colitis' }, { value: 'cd', label: 'Crohn’s disease' }]} />
      {tab === 'uc' ? (
        <div className="space-y-3">
          <Tabs label="Prior advanced therapy" value={exp} onChange={setExp} items={[{ value: 'naive', label: 'Advanced-therapy naive' }, { value: 'exposed', label: 'Prior advanced therapy (esp. anti-TNF)' }]} />
          <div className="grid gap-2">
            {UC_TIERS[exp].map((t) => (
              <div key={t.tier} className="flex flex-wrap items-center gap-2 rounded-2xl border border-border p-3">
                <Badge tone={t.tone} className="w-32 justify-center">
                  {t.tier}
                </Badge>
                {t.drugs.map((d) => (
                  <span key={d} className="rounded-lg bg-muted px-2 py-1 text-sm font-medium">
                    {d}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <ul className="space-y-1.5 text-sm leading-relaxed">
            <li>
              <RichText text="Start advanced therapy early for moderate–severe UC rather than stepping up through 5-ASA; 5-ASA can be stopped once advanced therapy works. [@aga2024uc]" />
            </li>
            <li>
              <RichText text="*US labels restrict JAK inhibitors to patients with an inadequate response to a TNF antagonist; weigh cardiovascular and VTE risk. VARSITY: vedolizumab beat adalimumab head-to-head. [@varsity2019,acg2025uc]" />
            </li>
          </ul>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              ['Anti-TNF', 'Infliximab, adalimumab, certolizumab pegol — best with a thiopurine (SONIC); first choice for perianal fistulas (infliximab).'],
              ['Anti-integrin', 'Vedolizumab — gut-selective, favorable safety; slower onset.'],
              ['IL-12/23 & IL-23', 'Ustekinumab; risankizumab, mirikizumab, guselkumab. Ustekinumab ≈ adalimumab (SEAVUE).'],
              ['JAK inhibitor', 'Upadacitinib — after anti-TNF failure per US label; fast onset.'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-border p-3">
                <p className="font-semibold">{k}</p>
                <p className="mt-1 text-sm text-foreground/85">{v}</p>
              </div>
            ))}
          </div>
          <ul className="space-y-1.5 text-sm leading-relaxed">
            <li>
              <RichText text="Moderate–severe or high-risk Crohn’s: early advanced therapy — top-down infliximab + immunomodulator gave 79% vs 15% sustained remission in PROFILE. [@profile2024,acg2025cd]" />
            </li>
            <li>
              <RichText text="Do not use mesalamine for Crohn’s; budesonide is for mild ileocecal induction only, not maintenance. [@acg2025cd]" />
            </li>
            <li>
              <RichText text="After ileocolonic resection: colonoscopy at 6–12 months to catch recurrence; treat high-risk patients prophylactically. [@acg2025cd]" />
            </li>
          </ul>
        </div>
      )}
      <SourceLine text="Efficacy tiers from the AGA 2024 living UC guideline (network meta-analysis); Crohn’s positioning from ACG 2025. [@aga2024uc,acg2025cd,sonic2010,seavue2022]" />
    </div>
  );
}

/* ───────────── Calprotectin ───────────── */

export function CalprotectinCalc() {
  const [v, setV] = useState('');
  const n = parseNum(v);
  const r = n !== undefined ? calprotectin(n) : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <NumberField label="Fecal calprotectin" unit="µg/g" value={v} onChange={setV} min={0} max={6000} />
          <SubHeading>Pre-analytic pitfalls</SubHeading>
          <p className="text-sm leading-relaxed text-muted-foreground">NSAIDs, PPIs, GI infection, colorectal neoplasia and diverticulitis all raise calprotectin. It reflects inflammation — not its cause.</p>
        </>
      }
      result={<ResultPanel title="Interpretation" ready={!!r} tone={r?.tone ?? 'neutral'} score={n !== undefined ? `${n} µg/g` : undefined} detail={r?.text} />}
      footer={<SourceLine text="Calprotectin ≤40–50 µg/g with normal CRP makes IBD very unlikely in IBS-like symptoms; in known IBD it is a monitoring target. [@menees2015,stride2,calm2017]" />}
    />
  );
}
