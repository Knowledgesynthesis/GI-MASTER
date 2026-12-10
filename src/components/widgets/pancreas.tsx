import { useState } from 'react';
import { atlantaSeverity, bisap, collectionName, marshall, sirs, type CvStatus } from '@/lib/calculators/pancreas';
import { lab, labToCanonical } from '@/lib/units';
import { cn, parseNum, round } from '@/lib/utils';
import { CheckRow, LabField, NumberField, Segmented, Tabs } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { Badge } from '@/components/ui/badge';
import { RichText } from '@/components/content/rich-text';
import { ORDER_SETS } from '@/content/interactives';
import { CalcShell, FieldGrid, SourceLine, SubHeading, UnitToggle } from './kit';
import { OrderSetChallenge } from './generic';

/* ───────────── Severity (SIRS · BISAP · Marshall · Atlanta) ───────────── */

type Tab = 'early' | 'organ' | 'atlanta';

export function ApSeverity() {
  const [tab, setTab] = useState<Tab>('early');
  return (
    <div className="space-y-4">
      <Tabs
        label="Severity tools"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'early', label: 'Admission: SIRS + BISAP' },
          { value: 'organ', label: 'Organ failure: Marshall' },
          { value: 'atlanta', label: 'Final grade: Atlanta' },
        ]}
      />
      {tab === 'early' && <EarlyScores />}
      {tab === 'organ' && <MarshallPanel />}
      {tab === 'atlanta' && <AtlantaPanel />}
    </div>
  );
}

function EarlyScores() {
  const [v, setV] = useState({ temp: '', hr: '', rr: '', wbc: '' });
  const [b, setB] = useState({ bun: false, mental: false, age: false, effusion: false });
  const s = sirs({ tempC: parseNum(v.temp), hr: parseNum(v.hr), rr: parseNum(v.rr), wbc: parseNum(v.wbc) });
  const r = bisap({ bunOver25: b.bun, impairedMentalStatus: b.mental, sirs: s.present, ageOver60: b.age, pleuralEffusion: b.effusion });
  return (
    <CalcShell
      inputs={
        <>
          <SubHeading>SIRS (≥2 = present)</SubHeading>
          <FieldGrid>
            <NumberField label="Temperature" unit="°C" value={v.temp} onChange={(x) => setV((p) => ({ ...p, temp: x }))} min={30} max={43} hint=">38 or <36" />
            <NumberField label="Heart rate" unit="bpm" value={v.hr} onChange={(x) => setV((p) => ({ ...p, hr: x }))} min={20} max={250} hint=">90" />
            <NumberField label="Respiratory rate" unit="/min" value={v.rr} onChange={(x) => setV((p) => ({ ...p, rr: x }))} min={4} max={70} hint=">20 (or PaCO₂ <32)" />
            <NumberField label="WBC" unit="×10³/µL" value={v.wbc} onChange={(x) => setV((p) => ({ ...p, wbc: x }))} min={0.1} max={80} hint=">12 or <4" />
          </FieldGrid>
          <SubHeading>BISAP</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            <CheckRow checked={b.bun} onChange={(x) => setB((p) => ({ ...p, bun: x }))} label="BUN >25 mg/dL" />
            <CheckRow checked={b.mental} onChange={(x) => setB((p) => ({ ...p, mental: x }))} label="Impaired mental status" description="GCS <15" />
            <CheckRow checked={b.age} onChange={(x) => setB((p) => ({ ...p, age: x }))} label="Age >60" />
            <CheckRow checked={b.effusion} onChange={(x) => setB((p) => ({ ...p, effusion: x }))} label="Pleural effusion" />
            <div className={cn('rounded-xl border p-3 text-sm sm:col-span-2', s.present ? 'border-amber-500/40 bg-amber-500/[0.06]' : 'border-border bg-muted/40')}>
              SIRS: <strong>{s.count}/4</strong> criteria → {s.present ? 'present (+1 BISAP)' : 'absent'}
            </div>
          </div>
        </>
      }
      result={<ResultPanel title="BISAP" score={r.score} max={r.max} tone={r.tone} label={r.label} detail={r.detail} breakdown={r.breakdown} />}
      footer={
        <SourceLine text="Persistent SIRS (>48 h) signals risk of organ failure. No admission score is accurate enough to replace reassessment; severity is defined by organ failure. [@bisap2008,acg2024ap,atlanta2012]" />
      }
    />
  );
}

function MarshallPanel() {
  const [pao2, setPao2] = useState('');
  const [fio2, setFio2] = useState('');
  const [cr, setCr] = useState(lab());
  const [cv, setCv] = useState<CvStatus>('normal');
  const p = parseNum(pao2);
  const f = parseNum(fio2);
  const pf = p !== undefined && f ? p / (f > 1 ? f / 100 : f) : undefined;
  const creat = labToCanonical('creatinine', cr);
  const m = marshall({ pfRatio: pf, creatinine: creat, cv });
  const ORG = [
    ['respiratory', 'Respiratory', pf !== undefined ? `PaO₂/FiO₂ ${round(pf)}` : 'enter PaO₂ and FiO₂'],
    ['renal', 'Renal', creat !== undefined ? `creatinine ${round(creat, 2)} mg/dL` : 'enter creatinine'],
    ['cardiovascular', 'Cardiovascular', cv],
  ] as const;
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex justify-end">
            <UnitToggle />
          </div>
          <FieldGrid>
            <NumberField label="PaO₂" unit="mmHg" value={pao2} onChange={setPao2} min={20} max={600} />
            <NumberField label="FiO₂" unit="% or 0–1" value={fio2} onChange={setFio2} hint="Room air = 21%" min={0.21} max={100} />
          </FieldGrid>
          <LabField label="Creatinine" labKey="creatinine" value={cr} onChange={setCr} min={0.2} max={15} />
          <Segmented
            label="Cardiovascular (systolic BP)"
            value={cv}
            onChange={setCv}
            options={[
              { value: 'normal', label: '>90' },
              { value: 'fluid-responsive', label: '<90, fluid-responsive' },
              { value: 'not-fluid-responsive', label: '<90, not responsive' },
              { value: 'ph-below-7.3', label: '<90, pH <7.3' },
              { value: 'ph-below-7.2', label: '<90, pH <7.2' },
            ]}
          />
        </>
      }
      result={
        <ResultPanel
          title="Modified Marshall"
          tone={m.multiOrgan ? 'critical' : m.organFailure ? 'high' : 'low'}
          score={m.organFailure ? (m.multiOrgan ? 'Multi-organ failure' : 'Organ failure') : 'No organ failure'}
          detail={
            <>
              <ul className="space-y-1.5">
                {ORG.map(([k, label, note]) => (
                  <li key={k} className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      {label} <span className="text-muted-foreground">· {note}</span>
                    </span>
                    <Badge tone={m.organs[k] >= 2 ? 'critical' : m.organs[k] === 1 ? 'moderate' : 'low'}>{m.organs[k]}</Badge>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm">A score ≥2 in any system = organ failure. If it resolves within 48 h it is transient (moderately severe AP); beyond 48 h it is persistent (severe AP).</p>
            </>
          }
        />
      }
      footer={<SourceLine text="Revised Atlanta classification uses the modified Marshall score. [@atlanta2012]" />}
    />
  );
}

function AtlantaPanel() {
  const [of, setOf] = useState<'none' | 'transient' | 'persistent'>('none');
  const [local, setLocal] = useState(false);
  const [systemic, setSystemic] = useState(false);
  const r = atlantaSeverity({ organFailure: of, localComplications: local, systemicComplication: systemic });
  return (
    <CalcShell
      inputs={
        <>
          <Segmented
            label="Organ failure (modified Marshall ≥2)"
            value={of}
            onChange={setOf}
            options={[
              { value: 'none', label: 'None' },
              { value: 'transient', label: 'Transient (<48 h)' },
              { value: 'persistent', label: 'Persistent (>48 h)' },
            ]}
          />
          <CheckRow checked={local} onChange={setLocal} label="Local complications" description="Collections or necrosis, gastric outlet obstruction, splanchnic thrombosis, colonic necrosis" />
          <CheckRow checked={systemic} onChange={setSystemic} label="Systemic complication" description="Exacerbation of pre-existing comorbidity (e.g., coronary disease, COPD)" />
        </>
      }
      result={<ResultPanel title="Revised Atlanta grade" tone={r.tone} score={r.grade} detail={r.detail} />}
      footer={<SourceLine text="Atlanta 2012 revision; mortality figures from the consensus document. [@atlanta2012]" />}
    />
  );
}

/* ───────────── Fluid planner ───────────── */

export function ApFluids() {
  const [w, setW] = useState('');
  const [hypo, setHypo] = useState(true);
  const kg = parseNum(w);
  const plans =
    kg && kg > 0
      ? {
          moderate: { bolus: hypo ? 10 * kg : 0, rate: 1.5 * kg },
          aggressive: { bolus: 20 * kg, rate: 3 * kg },
        }
      : undefined;
  const total = (p: { bolus: number; rate: number }, bolusHours: number) => Math.round(p.bolus + p.rate * (24 - (p.bolus ? bolusHours : 0)));
  const mod = plans && total(plans.moderate, 1);
  const agg = plans && total(plans.aggressive, 2);
  return (
    <CalcShell
      inputs={
        <>
          <NumberField label="Body weight" unit="kg" value={w} onChange={setW} min={30} max={250} />
          <CheckRow checked={hypo} onChange={setHypo} label="Hypovolemic at presentation" description="Tachycardia, hypotension, oliguria, rising hematocrit or BUN" />
          <div className="rounded-2xl bg-muted/50 p-4 text-sm leading-relaxed">
            <p className="font-semibold">Reassess at 3, 12, 24, 48 and 72 h</p>
            <p className="mt-1 text-muted-foreground">
              Look for persistent hypovolemia (give a further 10 mL/kg) and for fluid overload (stop or slow). Lactated Ringer’s is preferred over saline. Stop IV fluids once the patient is drinking.
            </p>
          </div>
        </>
      }
      result={
        <ResultPanel
          title="Moderate plan (WATERFALL)"
          ready={!!plans}
          placeholder="Enter body weight to calculate volumes."
          tone="low"
          score={plans ? `${Math.round(plans.moderate.rate)} mL/h` : undefined}
          label={plans && (plans.moderate.bolus ? `after a ${Math.round(plans.moderate.bolus)} mL bolus` : 'no bolus')}
          detail={
            plans && (
              <div className="space-y-3">
                <p>
                  ≈{mod?.toLocaleString()} mL in the first 24 h vs ≈{agg?.toLocaleString()} mL with the aggressive regimen (20 mL/kg bolus + 3 mL/kg/h).
                </p>
                <div className="space-y-1.5" aria-hidden>
                  {(
                    [
                      ['Moderate', mod ?? 0, 'bg-emerald-500'],
                      ['Aggressive', agg ?? 0, 'bg-rose-500'],
                    ] as const
                  ).map(([k, v, cls]) => (
                    <div key={k} className="flex items-center gap-2 text-xs">
                      <span className="w-20 text-muted-foreground">{k}</span>
                      <div className="h-2.5 flex-1 rounded-full bg-black/5 dark:bg-white/10">
                        <div className={cn('h-full rounded-full transition-[width] duration-500', cls)} style={{ width: `${(v / Math.max(mod ?? 1, agg ?? 1)) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">Aggressive fluids: fluid overload 20.5% vs 6.3%, with no improvement in outcomes.</p>
              </div>
            )
          }
        />
      }
      footer={<SourceLine text="Protocol from the WATERFALL trial; endorsed by ACG 2024 and IAP 2025. [@waterfall2022,acg2024ap,iap2025]" />}
    />
  );
}

/* ───────────── Collections ───────────── */

const COLL_INFO: Record<string, { def: string; plan: string }> = {
  'Acute peripancreatic fluid collection (APFC)': {
    def: 'Fluid without necrosis in interstitial edematous pancreatitis, <4 weeks, no wall.',
    plan: 'Most resolve spontaneously. Do not drain (risk of introducing infection).',
  },
  'Pancreatic pseudocyst': {
    def: 'Encapsulated fluid collection with a well-defined wall and no solid necrotic material, ≥4 weeks after interstitial pancreatitis.',
    plan: 'Drain only if symptomatic or complicated (infection, obstruction, bleeding) — EUS-guided transmural drainage is preferred. Size alone is not an indication.',
  },
  'Acute necrotic collection (ANC)': {
    def: 'Fluid plus necrotic material in necrotizing pancreatitis, <4 weeks, no defined wall.',
    plan: 'Supportive care. If infected (gas on CT or clinical deterioration), start antibiotics and postpone drainage until walled off if possible.',
  },
  'Walled-off necrosis (WON)': {
    def: 'Mature, encapsulated collection of necrosis with a well-defined wall, ≥4 weeks after onset.',
    plan: 'Intervene if infected or symptomatic: step-up approach — endoscopic (or percutaneous) drainage first, necrosectomy only if needed.',
  },
};

export function ApCollections() {
  const [weeks, setWeeks] = useState<'<4' | '≥4'>('<4');
  const [nec, setNec] = useState(false);
  const name = collectionName(weeks, nec);
  const info = COLL_INFO[name];
  const cells: { w: '<4' | '≥4'; n: boolean }[] = [
    { w: '<4', n: false },
    { w: '≥4', n: false },
    { w: '<4', n: true },
    { w: '≥4', n: true },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4">
        <Segmented label="Time since onset" value={weeks} onChange={setWeeks} options={[{ value: '<4', label: '<4 weeks' }, { value: '≥4', label: '≥4 weeks' }]} />
        <Segmented label="Necrosis on imaging?" value={nec ? 'y' : 'n'} onChange={(v) => setNec(v === 'y')} options={[{ value: 'n', label: 'No (fluid only)' }, { value: 'y', label: 'Yes (necrotizing)' }]} />
        <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-center text-xs" role="presentation">
          <span />
          <span className="pb-1 font-semibold text-muted-foreground">&lt;4 weeks</span>
          <span className="pb-1 font-semibold text-muted-foreground">≥4 weeks</span>
          {[false, true].map((n) => (
            <div key={String(n)} className="contents">
              <span className="flex items-center pr-2 text-left font-semibold text-muted-foreground">{n ? 'Necrosis' : 'Fluid'}</span>
              {cells
                .filter((c) => c.n === n)
                .map((c) => {
                  const on = c.w === weeks && c.n === nec;
                  const label = collectionName(c.w, c.n).match(/\(([^)]+)\)/)?.[1] ?? 'Pseudocyst';
                  return (
                    <button
                      key={c.w}
                      type="button"
                      onClick={() => {
                        setWeeks(c.w);
                        setNec(c.n);
                      }}
                      className={cn('rounded-xl border p-3 text-sm font-bold transition', on ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'border-border bg-card hover:bg-muted')}
                    >
                      {label}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
      </div>
      <div key={name} className="animate-fade-up space-y-3 rounded-2xl border border-border bg-muted/30 p-4">
        <p className="text-lg font-bold">{name}</p>
        <p className="text-[15px] leading-relaxed">{info.def}</p>
        <p className="text-[15px] leading-relaxed">
          <span className="font-semibold">Management: </span>
          {info.plan}
        </p>
        <p className="text-sm text-muted-foreground">
          <RichText text="Infected necrosis: antibiotics that penetrate necrosis (e.g., carbapenem), delay drainage until walled off, then endoscopic step-up. [@pointer2021,tension2018,panter2010,atlanta2012]" />
        </p>
      </div>
    </div>
  );
}

export function ApOrders() {
  return <OrderSetChallenge sets={ORDER_SETS['ap-orders']} />;
}
