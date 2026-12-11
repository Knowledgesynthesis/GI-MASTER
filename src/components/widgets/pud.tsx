import { useState } from 'react';
import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react';
import { hpRegimen, hpTestAdvice, type RegimenInput } from '@/lib/calculators/hpylori';
import { cn, parseNum } from '@/lib/utils';
import { CheckRow, NumberField, Segmented } from '@/components/ui/fields';
import { Badge } from '@/components/ui/badge';
import { ResultPanel } from '@/components/ui/result';
import { CalcShell, SourceLine } from './kit';

/* ───────────── Test readiness ───────────── */

export function HpTestReadiness() {
  const [purpose, setPurpose] = useState<'diagnosis' | 'test-of-cure'>('diagnosis');
  const [s, setS] = useState({ ppi: false, abx: false, endo: false, bleed: false });
  const [weeks, setWeeks] = useState('');
  const r = hpTestAdvice({
    purpose,
    ppiWithin2Weeks: s.ppi,
    antibioticsOrBismuthWithin4Weeks: s.abx,
    endoscopyIndicated: s.endo,
    activeBleeding: s.bleed,
    weeksSinceTreatment: parseNum(weeks),
  });
  return (
    <CalcShell
      inputs={
        <>
          <Segmented
            label="Purpose"
            value={purpose}
            onChange={setPurpose}
            options={[
              { value: 'diagnosis', label: 'Diagnose infection' },
              { value: 'test-of-cure', label: 'Prove eradication' },
            ]}
          />
          {purpose === 'test-of-cure' && <NumberField label="Weeks since finishing therapy" value={weeks} onChange={setWeeks} unit="weeks" min={0} max={520} />}
          <div className="grid gap-2">
            <CheckRow checked={s.ppi} onChange={(v) => setS((p) => ({ ...p, ppi: v }))} label="PPI or vonoprazan in the last 2 weeks" />
            <CheckRow checked={s.abx} onChange={(v) => setS((p) => ({ ...p, abx: v }))} label="Antibiotics or bismuth in the last 4 weeks" />
            {purpose === 'diagnosis' && (
              <>
                <CheckRow checked={s.endo} onChange={(v) => setS((p) => ({ ...p, endo: v }))} label="Endoscopy is indicated anyway" description="Alarm features, age-based criteria, ulcer follow-up" />
                <CheckRow checked={s.bleed} onChange={(v) => setS((p) => ({ ...p, bleed: v }))} label="Acute upper GI bleeding" />
              </>
            )}
          </div>
        </>
      }
      result={
        <ResultPanel
          title="Testing plan"
          tone={r.ready ? 'low' : 'high'}
          score={r.ready ? 'Ready to test' : 'Not yet'}
          detail={
            <div className="space-y-3 text-sm">
              {r.warnings.map((w) => (
                <p key={w} className="flex gap-2">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden /> {w}
                </p>
              ))}
              <div>
                <p className="font-semibold">Use</p>
                <ul className="mt-1 space-y-1">
                  {r.recommended.map((x) => (
                    <li key={x} className="flex gap-2">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold">Avoid</p>
                <ul className="mt-1 space-y-1">
                  {r.avoid.map((x) => (
                    <li key={x} className="flex gap-2">
                      <CircleX className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          }
        />
      }
      footer={<SourceLine text="Washout periods and test choice per ACG 2024 and Maastricht VI. [@acg2024hp,maastricht6]" />}
    />
  );
}

/* ───────────── Regimen selector ───────────── */

const STRENGTH_TONE = { Preferred: 'low', Alternative: 'moderate', 'Only if susceptible': 'high' } as const;

export function HpRegimenSelector() {
  const [s, setS] = useState<RegimenInput>({
    history: 'naive',
    priorBqt: false,
    priorClarithromycin: false,
    penicillinAllergy: false,
    clarithromycinSusceptibility: 'unknown',
    levofloxacinSusceptible: false,
  });
  const set = <K extends keyof RegimenInput>(k: K, v: RegimenInput[K]) => setS((p) => ({ ...p, [k]: v }));
  const r = hpRegimen(s);
  return (
    <CalcShell
      inputs={
        <>
          <Segmented
            label="Treatment history"
            value={s.history}
            onChange={(v) => set('history', v)}
            options={[
              { value: 'naive', label: 'Treatment-naive' },
              { value: 'experienced', label: 'Failed therapy before' },
            ]}
          />
          {s.history === 'experienced' && (
            <div className="grid gap-2 sm:grid-cols-2">
              <CheckRow checked={s.priorBqt} onChange={(v) => set('priorBqt', v)} label="Bismuth quadruple already failed" />
              <CheckRow checked={s.priorClarithromycin} onChange={(v) => set('priorClarithromycin', v)} label="Clarithromycin regimen failed" />
            </div>
          )}
          <CheckRow checked={s.penicillinAllergy} onChange={(v) => set('penicillinAllergy', v)} label="Penicillin allergy label" />
          <Segmented
            label="Clarithromycin susceptibility"
            value={s.clarithromycinSusceptibility}
            onChange={(v) => set('clarithromycinSusceptibility', v)}
            options={[
              { value: 'unknown', label: 'Unknown' },
              { value: 'susceptible', label: 'Susceptible' },
              { value: 'resistant', label: 'Resistant' },
            ]}
          />
          {s.history === 'experienced' && (
            <CheckRow checked={s.levofloxacinSusceptible} onChange={(v) => set('levofloxacinSusceptible', v)} label="Levofloxacin susceptibility documented" />
          )}
        </>
      }
      result={
        <section aria-live="polite" className="space-y-3">
          {r.options.map((o, i) => (
            <article key={o.name} className={cn('animate-fade-up rounded-2xl border bg-card p-4', i === 0 && 'border-primary/40 ring-1 ring-primary/20')}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{o.name}</p>
                <Badge tone={STRENGTH_TONE[o.strength]}>{o.strength}</Badge>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{o.components}</p>
              <p className="mt-1 text-xs font-semibold text-muted-foreground">{o.days} days</p>
            </article>
          ))}
          <ul className="space-y-1.5 rounded-2xl bg-muted/50 p-4 text-sm">
            {r.notes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {n}
              </li>
            ))}
          </ul>
        </section>
      }
      footer={<SourceLine text="ACG 2024: 14-day regimens; bismuth quadruple preferred; rifabutin triple and vonoprazan–amoxicillin dual as alternatives; clarithromycin or levofloxacin only with documented susceptibility. [@acg2024hp,phalcon2022,graham2020]" />}
    />
  );
}

/* ───────────── NSAID planner ───────────── */

const GI_FACTORS = [
  ['age', 'Age >65'],
  ['dose', 'High-dose NSAID'],
  ['ulcer', 'Previous uncomplicated ulcer'],
  ['asa', 'Concurrent aspirin (any dose)'],
  ['steroid', 'Concurrent corticosteroid'],
  ['anticoag', 'Concurrent anticoagulant'],
] as const;

export function NsaidPlanner() {
  const [f, setF] = useState<Record<string, boolean>>({});
  const [complicated, setComplicated] = useState(false);
  const [cv, setCv] = useState(false);
  const n = GI_FACTORS.filter(([k]) => f[k]).length;
  const gi: 'low' | 'moderate' | 'high' = complicated || n > 2 ? 'high' : n > 0 ? 'moderate' : 'low';
  const plan = cv
    ? gi === 'high'
      ? { tone: 'critical' as const, title: 'Avoid NSAIDs and COX-2 inhibitors', text: 'Use non-NSAID analgesia. If an anti-inflammatory is truly unavoidable, celecoxib plus a PPI caused half the rebleeding of naproxen plus a PPI in this population.' }
      : { tone: 'moderate' as const, title: 'Naproxen + PPI', text: 'Naproxen has the most favorable cardiovascular profile among traditional NSAIDs; add a PPI because aspirin raises GI risk. Take aspirin before ibuprofen/naproxen dosing to avoid interference.' }
    : gi === 'high'
      ? { tone: 'high' as const, title: 'Alternative therapy — or COX-2 inhibitor + PPI', text: 'Combination of a COX-2 inhibitor and a PPI gives the lowest GI risk when an anti-inflammatory is needed.' }
      : gi === 'moderate'
        ? { tone: 'moderate' as const, title: 'NSAID + PPI', text: 'Lowest effective dose, shortest duration, with a PPI (or misoprostol).' }
        : { tone: 'low' as const, title: 'NSAID alone', text: 'Lowest effective dose for the shortest time; no routine gastroprotection needed.' };
  return (
    <CalcShell
      inputs={
        <>
          <CheckRow checked={complicated} onChange={setComplicated} label="Previous complicated ulcer (bleeding/perforation)" description="Puts the patient in the high GI-risk group on its own" />
          <div className="grid gap-2 sm:grid-cols-2">
            {GI_FACTORS.map(([k, label]) => (
              <CheckRow key={k} checked={!!f[k]} onChange={(v) => setF((p) => ({ ...p, [k]: v }))} label={label} />
            ))}
          </div>
          <CheckRow checked={cv} onChange={setCv} label="High cardiovascular risk (needs low-dose aspirin)" />
        </>
      }
      result={
        <ResultPanel
          title={`GI risk: ${gi} · CV risk: ${cv ? 'high' : 'low'}`}
          tone={plan.tone}
          score={plan.title}
          detail={
            <>
              <p>{plan.text}</p>
              <p className="mt-2 text-sm text-muted-foreground">Before long-term NSAID therapy, test for and eradicate H. pylori.</p>
            </>
          }
        />
      }
      footer={<SourceLine text="Risk matrix from the ACG NSAID guideline; COX-2 + PPI evidence from CONCERN. [@lanza2009,concern2017,acg2024hp]" />}
    />
  );
}
