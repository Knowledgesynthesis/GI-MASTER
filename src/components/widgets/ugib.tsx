import { useState } from 'react';
import { aims65, FORREST, glasgowBlatchford, rockall, type RockallInput } from '@/lib/calculators/ugib';
import { lab, labToCanonical } from '@/lib/units';
import { cn, parseNum, pct, postTestProbability } from '@/lib/utils';
import { CheckRow, LabField, NumberField, Segmented } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { TONES } from '@/components/ui/styles';
import { ORDER_SETS, TREES } from '@/content/interactives';
import { CalcActions, CalcShell, FieldGrid, SourceLine, UnitToggle } from './kit';
import { DecisionPathway, OrderSetChallenge } from './generic';
import { UlcerArt } from '@/components/diagrams/ulcer-art';

/* ───────────── Glasgow–Blatchford ───────────── */

const GBS_EMPTY = { bun: lab(), hb: lab(), sex: 'male' as 'male' | 'female', sbp: '', hr: '', melena: false, syncope: false, hepatic: false, cardiac: false };

export function GbsCalculator() {
  const [s, setS] = useState(GBS_EMPTY);
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS((p) => ({ ...p, [k]: v }));
  const bun = labToCanonical('bun', s.bun);
  const hb = labToCanonical('hemoglobin', s.hb);
  const sbp = parseNum(s.sbp);
  const hr = parseNum(s.hr);
  const ready = bun !== undefined && hb !== undefined && sbp !== undefined && hr !== undefined;
  const r = ready
    ? glasgowBlatchford({ bun, hb, sex: s.sex, sbp, hr, melena: s.melena, syncope: s.syncope, hepaticDisease: s.hepatic, cardiacFailure: s.cardiac })
    : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CalcActions
              onExample={() => setS({ bun: lab(32), hb: lab(10.8), sex: 'male', sbp: '104', hr: '102', melena: true, syncope: false, hepatic: false, cardiac: false })}
              onReset={() => setS(GBS_EMPTY)}
            />
            <UnitToggle />
          </div>
          <FieldGrid>
            <LabField label="BUN / urea" labKey="bun" value={s.bun} onChange={(v) => set('bun', v)} min={2} max={250} />
            <LabField label="Hemoglobin" labKey="hemoglobin" value={s.hb} onChange={(v) => set('hb', v)} min={3} max={22} />
            <NumberField label="Systolic BP" unit="mmHg" value={s.sbp} onChange={(v) => set('sbp', v)} min={40} max={260} />
            <NumberField label="Heart rate" unit="bpm" value={s.hr} onChange={(v) => set('hr', v)} min={20} max={250} />
          </FieldGrid>
          <Segmented label="Sex (Hb cut-offs differ)" value={s.sex} onChange={(v) => set('sex', v)} options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }]} />
          <div className="grid gap-2 sm:grid-cols-2">
            <CheckRow checked={s.melena} onChange={(v) => set('melena', v)} label="Melena" points="+1" />
            <CheckRow checked={s.syncope} onChange={(v) => set('syncope', v)} label="Presented with syncope" points="+2" />
            <CheckRow checked={s.hepatic} onChange={(v) => set('hepatic', v)} label="Hepatic disease" description="Known history or clinical/lab evidence" points="+2" />
            <CheckRow checked={s.cardiac} onChange={(v) => set('cardiac', v)} label="Cardiac failure" points="+2" />
          </div>
        </>
      }
      result={
        <ResultPanel
          title="Glasgow–Blatchford score"
          ready={!!r}
          score={r?.score}
          max={r?.max}
          tone={r?.tone ?? 'neutral'}
          label={r?.label}
          detail={r?.detail}
          breakdown={r?.breakdown}
        />
      }
      footer={<SourceLine text="GBS ≤1 identifies patients who can be managed as outpatients; it outperforms AIMS65 and Rockall for predicting intervention or death. [@blatchford2000,stanley2017,esge2026]" />}
    />
  );
}

/* ───────────── AIMS65 ───────────── */

export function Aims65Calculator() {
  const [s, setS] = useState({ albuminLow: false, inrHigh: false, alteredMentalStatus: false, sbpLow: false, age65: false });
  const r = aims65(s);
  const rows: [keyof typeof s, string, string][] = [
    ['albuminLow', 'Albumin <3.0 g/dL', 'A'],
    ['inrHigh', 'INR >1.5', 'I'],
    ['alteredMentalStatus', 'Altered mental status', 'M'],
    ['sbpLow', 'Systolic BP ≤90 mmHg', 'S'],
    ['age65', 'Age ≥65 years', '65'],
  ];
  return (
    <CalcShell
      inputs={
        <div className="grid gap-2">
          {rows.map(([k, label, letter]) => (
            <CheckRow
              key={k}
              checked={s[k]}
              onChange={(v) => setS((p) => ({ ...p, [k]: v }))}
              label={
                <span>
                  <span className="mr-2 inline-grid h-6 min-w-6 place-items-center rounded-md bg-muted px-1 text-xs font-bold">{letter}</span>
                  {label}
                </span>
              }
              points="+1"
            />
          ))}
        </div>
      }
      result={<ResultPanel title="AIMS65" score={r.score} max={r.max} tone={r.tone} label={r.label} detail={r.detail} />}
      footer={<SourceLine text="Derived to predict in-hospital mortality. [@saltzman2011,stanley2017]" />}
    />
  );
}

/* ───────────── Rockall ───────────── */

export function RockallCalculator() {
  const [age, setAge] = useState('');
  const [s, setS] = useState<Omit<RockallInput, 'age'>>({ shock: 'none', comorbidity: 'none', diagnosis: 'other', stigmata: 'none-or-dark-spot' });
  const a = parseNum(age);
  const r = a !== undefined ? rockall({ age: a, ...s }) : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <NumberField label="Age" unit="years" value={age} onChange={setAge} min={12} max={110} />
          <Segmented
            label="Shock"
            value={s.shock}
            onChange={(v) => setS((p) => ({ ...p, shock: v }))}
            options={[
              { value: 'none', label: 'None', hint: 'HR <100, SBP ≥100' },
              { value: 'tachycardia', label: 'HR ≥100', hint: 'SBP ≥100' },
              { value: 'hypotension', label: 'SBP <100' },
            ]}
          />
          <Segmented
            label="Comorbidity"
            value={s.comorbidity}
            onChange={(v) => setS((p) => ({ ...p, comorbidity: v }))}
            options={[
              { value: 'none', label: 'None' },
              { value: 'major', label: 'CHF, IHD, major' },
              { value: 'renal-liver-malignancy', label: 'Renal/liver failure, metastases' },
            ]}
          />
          <p className="pt-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">After endoscopy</p>
          <Segmented
            label="Diagnosis"
            value={s.diagnosis}
            onChange={(v) => setS((p) => ({ ...p, diagnosis: v }))}
            options={[
              { value: 'mallory-weiss-or-none', label: 'Mallory–Weiss / none' },
              { value: 'other', label: 'Other diagnosis' },
              { value: 'upper-gi-malignancy', label: 'Upper GI cancer' },
            ]}
          />
          <Segmented
            label="Stigmata of recent hemorrhage"
            value={s.stigmata}
            onChange={(v) => setS((p) => ({ ...p, stigmata: v }))}
            options={[
              { value: 'none-or-dark-spot', label: 'None / dark spot' },
              { value: 'major', label: 'Blood, clot, vessel, spurting' },
            ]}
          />
        </>
      }
      result={
        <ResultPanel
          title="Complete Rockall"
          ready={!!r}
          score={r?.score}
          max={11}
          tone={r?.tone ?? 'neutral'}
          label={r?.label}
          detail={
            r && (
              <>
                <p>{r.detail}</p>
                <p className="mt-2 text-sm text-muted-foreground">Pre-endoscopy (clinical) Rockall: {r.preEndoscopy} / 7</p>
              </>
            )
          }
          breakdown={r?.breakdown}
        />
      }
      footer={<SourceLine text="Rockall predicts mortality; it is not designed to select patients for discharge. [@rockall1996,stanley2017]" />}
    />
  );
}

/* ───────────── Upper or lower? (Bayes) ───────────── */

const FINDINGS = [
  { id: 'melenaExam', label: 'Melena on rectal examination', lr: 25 },
  { id: 'ngBlood', label: 'Blood or coffee grounds in a nasogastric aspirate', lr: 9.6 },
  { id: 'bunCr', label: 'BUN:creatinine ratio >30', lr: 7.5 },
  { id: 'priorUgib', label: 'Previous upper GI bleed', lr: 6.2 },
  { id: 'melenaHx', label: 'Patient reports black stools', lr: 5.5 },
  { id: 'clots', label: 'Blood clots in the stool', lr: 0.05 },
] as const;

export function UpperOrLower() {
  const [pretest, setPretest] = useState(50);
  const [on, setOn] = useState<Record<string, boolean>>({});
  const lr = FINDINGS.reduce((acc, f) => (on[f.id] ? acc * f.lr : acc), 1);
  const post = postTestProbability(pretest / 100, lr);
  const tone = post >= 0.8 ? 'critical' : post >= 0.5 ? 'high' : post >= 0.2 ? 'moderate' : 'low';
  return (
    <CalcShell
      inputs={
        <>
          <div>
            <label htmlFor="pretest" className="flex justify-between text-sm font-medium">
              <span>Pre-test probability of an upper source</span>
              <span className="tabular">{pretest}%</span>
            </label>
            <input id="pretest" type="range" min={5} max={95} step={5} value={pretest} onChange={(e) => setPretest(Number(e.target.value))} className="mt-2 w-full accent-[var(--color-primary)]" />
          </div>
          <div className="grid gap-2">
            {FINDINGS.map((f) => (
              <CheckRow
                key={f.id}
                checked={!!on[f.id]}
                onChange={(v) => setOn((p) => ({ ...p, [f.id]: v }))}
                label={f.label}
                points={<span className={f.lr < 1 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>LR {f.lr}</span>}
              />
            ))}
          </div>
        </>
      }
      result={
        <ResultPanel
          title="Probability of an upper GI source"
          score={pct(post)}
          tone={tone}
          label={lr === 1 ? 'No findings selected' : `Combined LR ×${lr < 1 ? lr.toFixed(2) : Math.round(lr * 10) / 10}`}
          detail={
            <div className="space-y-3">
              <ProbabilityBar pre={pretest / 100} post={post} />
              <p className="text-sm">
                Multiplying LRs assumes the findings are independent — they are not fully, so treat combined results as an upper bound. Melena on exam alone is the strongest single clue.
              </p>
            </div>
          }
        />
      }
      footer={<SourceLine text="Likelihood ratios from a systematic review of clinical findings in GI bleeding. [@srygley2012]" />}
    />
  );
}

function ProbabilityBar({ pre, post }: { pre: number; post: number }) {
  return (
    <div className="relative h-8" aria-hidden>
      <div className="absolute inset-x-0 top-3 h-2 rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 opacity-80" />
      <div className="absolute top-0 h-8 w-0.5 bg-muted-foreground/60" style={{ left: `${pre * 100}%` }} title="pre-test" />
      <div className="absolute top-0.5 h-7 w-7 -translate-x-1/2 rounded-full border-4 border-card bg-foreground shadow transition-[left] duration-500" style={{ left: `${post * 100}%` }} />
      <span className="absolute -bottom-4 text-[10px] text-muted-foreground" style={{ left: `calc(${pre * 100}% - 1rem)` }}>
        pre-test
      </span>
    </div>
  );
}

/* ───────────── Forrest explorer ───────────── */

export function ForrestExplorer() {
  const [sel, setSel] = useState<(typeof FORREST)[number]['id']>('Ia');
  const f = FORREST.find((x) => x.id === sel)!;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {FORREST.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setSel(x.id)}
            aria-pressed={sel === x.id}
            className={cn(
              'group flex flex-col items-center gap-1 rounded-2xl border p-2 transition',
              sel === x.id ? 'border-primary bg-primary/[0.07] ring-2 ring-primary/20' : 'border-border hover:bg-muted/60',
            )}
          >
            <UlcerArt kind={x.id} className="h-16 w-16" />
            <span className="text-sm font-bold">{x.id}</span>
            <span className="text-center text-[11px] leading-tight text-muted-foreground">{x.name}</span>
          </button>
        ))}
      </div>
      <div key={f.id} className={cn('animate-fade-up grid gap-4 rounded-2xl border p-4 sm:grid-cols-[auto_1fr]', TONES[f.risk].border, TONES[f.risk].soft)}>
        <UlcerArt kind={f.id} className="h-28 w-28 justify-self-center" />
        <div>
          <p className="text-lg font-bold">
            Forrest {f.id} · {f.name}
          </p>
          <div className="mt-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Rebleeding without endoscopic therapy</span>
              <span className={cn('font-bold tabular', TONES[f.risk].text)}>{f.rebleed}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <div className={cn('h-full rounded-full transition-[width] duration-500', TONES[f.risk].bar)} style={{ width: `${f.rebleed}%` }} />
            </div>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed">{f.action}</p>
        </div>
      </div>
      <SourceLine text="Rebleeding rates without endoscopic therapy from classic series; treatment per ESGE 2026. After endoscopic hemostasis of high-risk stigmata: high-dose PPI for 72 h, then twice daily to day 14. [@laine1994,esge2026,acg2021ugib]" />
    </div>
  );
}

export function UgibOrders() {
  return <OrderSetChallenge sets={ORDER_SETS['ugib-orders']} />;
}

export function Antithrombotics() {
  return <DecisionPathway tree={TREES.antithrombotics} />;
}

