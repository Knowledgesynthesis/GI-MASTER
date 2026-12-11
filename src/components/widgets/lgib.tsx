import { useState } from 'react';
import { oakland, shockIndex } from '@/lib/calculators/lgib';
import { lab, labToCanonical } from '@/lib/units';
import { cn, parseNum, round } from '@/lib/utils';
import { CheckRow, LabField, NumberField, Segmented } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { TREES } from '@/content/interactives';
import { CalcActions, CalcShell, FieldGrid, SourceLine, UnitToggle } from './kit';
import { DecisionPathway } from './generic';

const EMPTY = { age: '', sex: 'male' as 'male' | 'female', prior: false, dre: false, hr: '', sbp: '', hb: lab() };

export function OaklandCalculator() {
  const [s, setS] = useState(EMPTY);
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS((p) => ({ ...p, [k]: v }));
  const age = parseNum(s.age);
  const hr = parseNum(s.hr);
  const sbp = parseNum(s.sbp);
  const hb = labToCanonical('hemoglobin', s.hb);
  const ready = age !== undefined && hr !== undefined && sbp !== undefined && hb !== undefined;
  const r = ready ? oakland({ age, sex: s.sex, previousLgibAdmission: s.prior, dreBlood: s.dre, hr, sbp, hb }) : undefined;
  const si = hr !== undefined && sbp ? shockIndex(hr, sbp) : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CalcActions
              onExample={() => setS({ age: '58', sex: 'female', prior: false, dre: true, hr: '84', sbp: '138', hb: lab(13.4) })}
              onReset={() => setS(EMPTY)}
            />
            <UnitToggle />
          </div>
          <FieldGrid>
            <NumberField label="Age" unit="years" value={s.age} onChange={(v) => set('age', v)} min={16} max={110} />
            <LabField label="Hemoglobin" labKey="hemoglobin" value={s.hb} onChange={(v) => set('hb', v)} min={3} max={22} />
            <NumberField label="Heart rate" unit="bpm" value={s.hr} onChange={(v) => set('hr', v)} min={20} max={250} />
            <NumberField label="Systolic BP" unit="mmHg" value={s.sbp} onChange={(v) => set('sbp', v)} min={40} max={260} />
          </FieldGrid>
          <Segmented label="Sex" value={s.sex} onChange={(v) => set('sex', v)} options={[{ value: 'male', label: 'Male (+1)' }, { value: 'female', label: 'Female' }]} />
          <div className="grid gap-2 sm:grid-cols-2">
            <CheckRow checked={s.prior} onChange={(v) => set('prior', v)} label="Previous admission for LGIB" points="+1" />
            <CheckRow checked={s.dre} onChange={(v) => set('dre', v)} label="Blood on digital rectal exam" points="+1" />
          </div>
        </>
      }
      result={
        <>
          <ResultPanel title="Oakland score" ready={!!r} score={r?.score} max={r?.max} tone={r?.tone ?? 'neutral'} label={r?.label} detail={r?.detail} breakdown={r?.breakdown} />
          {si && (
            <div className={cn('rounded-2xl border p-4 text-sm', si.significant ? 'border-rose-500/40 bg-rose-500/[0.06]' : 'border-border bg-muted/40')}>
              <p className="font-semibold">
                Shock index {round(si.si, 2)} {si.significant ? '— hemodynamically significant' : ''}
              </p>
              <p className="mt-1 text-muted-foreground">
                {si.significant
                  ? 'HR ÷ SBP ≥1: resuscitate, consider an upper source, and get CT angiography rather than waiting for colonoscopy.'
                  : 'Below 1: CTA is not the default first test; proceed by Oakland score.'}
              </p>
            </div>
          )}
        </>
      }
      footer={<SourceLine text="Oakland ≤8 predicts ~95% probability of safe discharge; the ACG 2023 guideline endorses this threshold. [@oakland2017,acg2023lgib,bsg2019]" />}
    />
  );
}

export function LgibPathway() {
  return <DecisionPathway tree={TREES['lgib-pathway']} />;
}

const LADDER = [
  { name: 'Tagged red-cell scintigraphy', lo: 0.05, hi: 0.1, note: 'Most sensitive and can catch intermittent bleeding over hours — but localizes poorly and is rarely available out of hours.' },
  { name: 'CT angiography', lo: 0.3, hi: 0.5, note: 'First test for ongoing, hemodynamically significant bleeding: fast, localizes, and maps the vessel for embolization.' },
  { name: 'Catheter angiography', lo: 0.5, hi: 1.0, note: 'Therapeutic (super-selective embolization). Highest yield within 90 minutes of a positive CTA.' },
] as const;

export function BleedImaging() {
  const scale = (x: number) => ((Math.log10(x) - Math.log10(0.02)) / (Math.log10(2) - Math.log10(0.02))) * 100;
  return (
    <div className="space-y-4">
      <div className="relative ml-1 pt-6">
        <div className="absolute top-0 right-0 left-0 flex justify-between text-[10px] text-muted-foreground tabular">
          {[0.02, 0.05, 0.1, 0.2, 0.5, 1, 2].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${scale(t)}%` }}>
              {t}
            </span>
          ))}
        </div>
        <div className="space-y-3">
          {LADDER.map((l, i) => (
            <div key={l.name}>
              <p className="mb-1 text-sm font-semibold">{l.name}</p>
              <div className="relative h-3 rounded-full bg-muted">
                <div
                  className={cn('absolute inset-y-0 rounded-full', ['bg-sky-500', 'bg-violet-500', 'bg-rose-500'][i])}
                  style={{ left: `${scale(l.lo)}%`, right: 0 }}
                />
                <div className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${scale(l.lo)}%` }} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Detects from ~{l.lo}–{l.hi} mL/min. {l.note}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-right text-[11px] text-muted-foreground">bleeding rate, mL/min (log scale) →</p>
      </div>
      <SourceLine text="Colonoscopy has no rate threshold: it is the first test in stable patients and can treat diverticular bleeding with clips or band ligation. [@acg2023lgib]" />
    </div>
  );
}
