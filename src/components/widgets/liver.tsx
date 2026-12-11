import { useState } from 'react';
import { CircleCheck, Circle } from 'lucide-react';
import {
  apapNomogram,
  childPugh,
  kingsApap,
  kingsNonApap,
  lftPattern,
  lille,
  maddrey,
  meld3,
  saag,
  sbpAlbuminIndicated,
  WEST_HAVEN,
  type LftPattern,
} from '@/lib/calculators/liver';
import { lab, labToCanonical, type LabValue } from '@/lib/units';
import { cn, parseNum, round } from '@/lib/utils';
import { CheckRow, LabField, NumberField, Segmented, Tabs } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { TONES } from '@/components/ui/styles';
import { RichText } from '@/components/content/rich-text';
import { ApapChart } from '@/components/diagrams/apap-chart';
import { CalcActions, CalcShell, FieldGrid, SourceLine, SubHeading, UnitToggle } from './kit';

const canon = labToCanonical;

/* ───────────── LFT pattern ───────────── */

const DIFFERENTIAL: Record<LftPattern, string> = {
  normal: 'Liver enzymes within reference limits. Note that “normal” ALT is overestimated by many labs: true upper limits are ~29–33 U/L in men and ~19–25 U/L in women. [@acg2017lft]',
  hepatocellular: 'Viral hepatitis (A, B, C, E), drug/toxin (including acetaminophen and supplements), ischemia, autoimmune hepatitis, Wilson disease (young), MASLD/alcohol (milder rises), hemochromatosis, celiac disease. Check INR and bilirubin to gauge synthetic function. [@acg2017lft,acg2021dili]',
  mixed: 'Drug-induced liver injury classically; also infiltrative disease, early obstruction or hepatitis with cholestasis. Review every drug and supplement. [@acg2021dili]',
  cholestatic: 'Ultrasound first. Dilated ducts → obstruction (stones, malignancy, stricture) → MRCP/EUS/ERCP. Non-dilated → PBC (antimitochondrial antibody), PSC (MRCP), drugs (e.g., amoxicillin–clavulanate), infiltration, sepsis. Confirm hepatic origin with GGT. [@acg2017lft]',
  'isolated-bilirubin': 'Fractionate bilirubin: unconjugated → Gilbert syndrome (benign, ~5–10% of people) or hemolysis; conjugated → hepatobiliary disease. [@acg2017lft]',
};

export function LftPatternCalc() {
  const [s, setS] = useState({ alt: '', altUln: '33', ast: '', alp: '', alpUln: '120', bili: lab(), biliUln: '1.2' });
  const set = (k: keyof typeof s) => (v: string) => setS((p) => ({ ...p, [k]: v }));
  const alt = parseNum(s.alt);
  const altUln = parseNum(s.altUln);
  const alp = parseNum(s.alp);
  const alpUln = parseNum(s.alpUln);
  const ready = alt !== undefined && altUln && alp !== undefined && alpUln;
  const r = ready
    ? lftPattern({ alt, altUln, ast: parseNum(s.ast), alp, alpUln, bili: canon('bilirubin', s.bili), biliUln: parseNum(s.biliUln) })
    : undefined;
  const tone = r ? ({ normal: 'low', hepatocellular: 'high', mixed: 'moderate', cholestatic: 'moderate', 'isolated-bilirubin': 'neutral' } as const)[r.pattern] : 'neutral';
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CalcActions
              onExample={() => setS({ alt: '1840', altUln: '33', ast: '2210', alp: '140', alpUln: '120', bili: lab(3.1), biliUln: '1.2' })}
              onReset={() => setS({ alt: '', altUln: '33', ast: '', alp: '', alpUln: '120', bili: lab(), biliUln: '1.2' })}
            />
            <UnitToggle />
          </div>
          <FieldGrid>
            <NumberField label="ALT" unit="U/L" value={s.alt} onChange={set('alt')} min={1} max={20000} />
            <NumberField label="ALT upper limit" unit="U/L" value={s.altUln} onChange={set('altUln')} hint="Use your lab’s ULN" />
            <NumberField label="ALP" unit="U/L" value={s.alp} onChange={set('alp')} min={5} max={5000} />
            <NumberField label="ALP upper limit" unit="U/L" value={s.alpUln} onChange={set('alpUln')} />
            <NumberField label="AST (optional)" unit="U/L" value={s.ast} onChange={set('ast')} min={1} max={20000} />
            <LabField label="Bilirubin (optional)" labKey="bilirubin" value={s.bili} onChange={(v: LabValue) => setS((p) => ({ ...p, bili: v }))} min={0.1} max={60} />
          </FieldGrid>
        </>
      }
      result={
        <ResultPanel
          title="R ratio = (ALT/ULN) ÷ (ALP/ULN)"
          ready={!!r}
          tone={tone}
          score={r?.r ?? '—'}
          label={r && r.pattern.replace('-', ' ')}
          detail={
            r && (
              <div className="space-y-3">
                <RRuler r={r.r} />
                <p className="text-sm text-muted-foreground">
                  ALT {r.altX}× ULN · ALP {r.alpX}× ULN. R ≥5 hepatocellular, 2–5 mixed, ≤2 cholestatic.
                </p>
                {r.flags.map((f) => (
                  <p key={f.id} className={cn('rounded-xl border p-2.5 text-sm', TONES[f.tone].border, TONES[f.tone].soft)}>
                    {f.text}
                  </p>
                ))}
                <p className="text-sm leading-relaxed">
                  <RichText text={DIFFERENTIAL[r.pattern]} />
                </p>
              </div>
            )
          }
        />
      }
    />
  );
}

function RRuler({ r }: { r: number | null }) {
  if (r === null) return null;
  const pos = Math.min(100, (Math.log10(Math.max(0.2, r)) - Math.log10(0.2)) / (Math.log10(25) - Math.log10(0.2)) * 100);
  const mark = (x: number) => ((Math.log10(x) - Math.log10(0.2)) / (Math.log10(25) - Math.log10(0.2))) * 100;
  return (
    <div className="relative mt-1 h-9" aria-hidden>
      <div className="absolute inset-x-0 top-2 flex h-3 overflow-hidden rounded-full">
        <div className="bg-amber-400/80" style={{ width: `${mark(2)}%` }} />
        <div className="bg-violet-400/80" style={{ width: `${mark(5) - mark(2)}%` }} />
        <div className="flex-1 bg-rose-400/80" />
      </div>
      <div className="absolute top-0 h-7 w-1.5 -translate-x-1/2 rounded-full bg-foreground transition-[left] duration-500" style={{ left: `${pos}%` }} />
      <div className="absolute top-6 flex w-full justify-between text-[10px] text-muted-foreground">
        <span>cholestatic</span>
        <span>mixed</span>
        <span>hepatocellular</span>
      </div>
    </div>
  );
}

/* ───────────── MELD 3.0 ───────────── */

export function MeldCalc() {
  const [female, setFemale] = useState(false);
  const [dialysis, setDialysis] = useState(false);
  const [s, setS] = useState({ bili: lab(), cr: lab(), alb: lab(), na: '', inr: '' });
  const bili = canon('bilirubin', s.bili);
  const cr = canon('creatinine', s.cr);
  const alb = canon('albumin', s.alb);
  const na = parseNum(s.na);
  const inr = parseNum(s.inr);
  const ready = bili !== undefined && cr !== undefined && alb !== undefined && na !== undefined && inr !== undefined;
  const r = ready ? meld3({ female, bilirubin: bili, sodium: na, inr, creatinine: cr, albumin: alb, dialysis }) : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CalcActions
              onExample={() => {
                setFemale(true);
                setDialysis(false);
                setS({ bili: lab(4.2), cr: lab(1.6), alb: lab(2.6), na: '129', inr: '1.9' });
              }}
              onReset={() => setS({ bili: lab(), cr: lab(), alb: lab(), na: '', inr: '' })}
            />
            <UnitToggle />
          </div>
          <Segmented label="Sex" value={female ? 'f' : 'm'} onChange={(v) => setFemale(v === 'f')} options={[{ value: 'f', label: 'Female (+1.33)' }, { value: 'm', label: 'Male' }]} />
          <FieldGrid>
            <LabField label="Bilirubin" labKey="bilirubin" value={s.bili} onChange={(v) => setS((p) => ({ ...p, bili: v }))} min={0.1} max={60} />
            <NumberField label="INR" value={s.inr} onChange={(v) => setS((p) => ({ ...p, inr: v }))} min={0.8} max={12} />
            <LabField label="Creatinine" labKey="creatinine" value={s.cr} onChange={(v) => setS((p) => ({ ...p, cr: v }))} min={0.2} max={15} />
            <NumberField label="Sodium" unit="mmol/L" value={s.na} onChange={(v) => setS((p) => ({ ...p, na: v }))} min={100} max={170} />
            <LabField label="Albumin" labKey="albumin" value={s.alb} onChange={(v) => setS((p) => ({ ...p, alb: v }))} min={0.8} max={6} />
          </FieldGrid>
          <CheckRow checked={dialysis} onChange={setDialysis} label="Dialysis ≥2× (or ≥24 h CVVHD) in the past week" description="Creatinine is then set to 3.0 mg/dL" />
        </>
      }
      result={
        <ResultPanel
          title="MELD 3.0"
          ready={!!r}
          score={r?.score}
          max={40}
          tone={r?.tone ?? 'neutral'}
          detail={r && <p>{r.detail}</p>}
        />
      }
      footer={<SourceLine text="MELD 3.0 adds sex and albumin and caps creatinine at 3.0; bounds: bilirubin/INR ≥1, sodium 125–137, albumin 1.5–3.5. [@meld3]" />}
    />
  );
}

/* ───────────── Child–Pugh ───────────── */

export function ChildPughCalc() {
  const [s, setS] = useState({ bili: lab(), alb: lab(), inr: '' });
  const [ascites, setAscites] = useState<'none' | 'mild' | 'moderate-severe'>('none');
  const [he, setHe] = useState<'none' | 'grade-1-2' | 'grade-3-4'>('none');
  const bili = canon('bilirubin', s.bili);
  const alb = canon('albumin', s.alb);
  const inr = parseNum(s.inr);
  const r = bili !== undefined && alb !== undefined && inr !== undefined ? childPugh({ bilirubin: bili, albumin: alb, inr, ascites, encephalopathy: he }) : undefined;
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex justify-end">
            <UnitToggle />
          </div>
          <FieldGrid cols={3}>
            <LabField label="Bilirubin" labKey="bilirubin" value={s.bili} onChange={(v) => setS((p) => ({ ...p, bili: v }))} min={0.1} max={60} />
            <LabField label="Albumin" labKey="albumin" value={s.alb} onChange={(v) => setS((p) => ({ ...p, alb: v }))} min={0.8} max={6} />
            <NumberField label="INR" value={s.inr} onChange={(v) => setS((p) => ({ ...p, inr: v }))} min={0.8} max={12} />
          </FieldGrid>
          <Segmented label="Ascites" value={ascites} onChange={setAscites} options={[{ value: 'none', label: 'None' }, { value: 'mild', label: 'Mild' }, { value: 'moderate-severe', label: 'Moderate–severe' }]} />
          <Segmented label="Encephalopathy" value={he} onChange={setHe} options={[{ value: 'none', label: 'None' }, { value: 'grade-1-2', label: 'Grade 1–2' }, { value: 'grade-3-4', label: 'Grade 3–4' }]} />
        </>
      }
      result={<ResultPanel title="Child–Pugh" ready={!!r} score={r?.score} max={15} tone={r?.tone ?? 'neutral'} label={r?.label} detail={r?.detail} breakdown={r?.breakdown} />}
      footer={<SourceLine text="Subjective items (ascites, HE) limit precision; MELD 3.0 is used for transplant priority. [@pugh1973,garciapagan2010,baveno7]" />}
    />
  );
}

/* ───────────── Acetaminophen nomogram ───────────── */

export function ApapNomogramWidget() {
  const [h, setH] = useState('');
  const [level, setLevel] = useState<LabValue>(lab());
  const hours = parseNum(h);
  const conc = canon('acetaminophen', level);
  const r = hours !== undefined && conc !== undefined ? apapNomogram(hours, conc) : undefined;
  const tone = !r ? 'neutral' : r.highRisk ? 'critical' : r.treat ? 'high' : r.applicable ? 'low' : 'moderate';
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CalcActions
              onExample={() => {
                setH('9');
                setLevel(lab(110));
              }}
              onReset={() => {
                setH('');
                setLevel(lab());
              }}
            />
            <UnitToggle />
          </div>
          <FieldGrid>
            <NumberField label="Hours since a single acute ingestion" unit="h" value={h} onChange={setH} min={0} max={72} />
            <LabField label="Acetaminophen level" labKey="acetaminophen" value={level} onChange={setLevel} min={0} max={2000} />
          </FieldGrid>
          <ApapChart hours={hours} level={conc} />
        </>
      }
      result={
        <ResultPanel
          title="Interpretation"
          ready={!!r}
          tone={tone}
          score={r ? (r.highRisk ? 'High-risk' : r.treat ? 'Treat with NAC' : r.applicable ? 'Below line' : 'Nomogram n/a') : undefined}
          label={r?.applicable && r.line !== undefined ? `treatment line at ${round(hours!, 1)} h = ${r.line} µg/mL` : undefined}
          detail={
            r && (
              <div className="space-y-2">
                <p>{r.text}</p>
                <p className="text-sm text-muted-foreground">
                  NAC: at least 300 mg/kg over the first 20–24 h (dose capped at 100 kg). Do not stop at 21 h by default — reassess the level, ALT and INR first.
                </p>
              </div>
            )
          }
        />
      }
      footer={<SourceLine text="2023 US/Canada consensus: 150 treatment line from 4 h; high-risk line 300; unknown time of ingestion → treat. [@dart2023]" />}
    />
  );
}

/* ───────────── King's College ───────────── */

export function KingsCalc() {
  const [tab, setTab] = useState<'apap' | 'other'>('apap');
  const [a, setA] = useState({ ph: '', inr: '', cr: lab(), lactate: '' });
  const [he, setHe] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [n, setN] = useState({ inr: '', age: '', days: '', bili: lab(), unfav: false });
  const ra = kingsApap({ ph: parseNum(a.ph), inr: parseNum(a.inr), creatinine: canon('creatinine', a.cr), heGrade: he, lactate: parseNum(a.lactate) });
  const rn = kingsNonApap({ inr: parseNum(n.inr), age: parseNum(n.age), unfavorableEtiology: n.unfav, jaundiceToHeDays: parseNum(n.days), bilirubin: canon('bilirubin', n.bili) });
  const r = tab === 'apap' ? ra : rn;
  return (
    <div className="space-y-4">
      <Tabs label="Etiology" value={tab} onChange={setTab} items={[{ value: 'apap', label: 'Acetaminophen' }, { value: 'other', label: 'Other causes' }]} />
      <CalcShell
        inputs={
          tab === 'apap' ? (
            <>
              <NumberField label="Arterial pH (after resuscitation)" value={a.ph} onChange={(v) => setA((p) => ({ ...p, ph: v }))} min={6.6} max={7.7} hint="<7.30 alone meets criteria" />
              <SubHeading>Or all three of</SubHeading>
              <FieldGrid>
                <NumberField label="INR" value={a.inr} onChange={(v) => setA((p) => ({ ...p, inr: v }))} hint=">6.5" min={0.8} max={20} />
                <LabField label="Creatinine" labKey="creatinine" value={a.cr} onChange={(v) => setA((p) => ({ ...p, cr: v }))} hint=">3.4 mg/dL (300 µmol/L)" min={0.2} max={15} />
              </FieldGrid>
              <Segmented
                label="Encephalopathy grade"
                value={String(he) as '0'}
                onChange={(v) => setHe(Number(v) as 0)}
                options={[0, 1, 2, 3, 4].map((g) => ({ value: String(g) as '0', label: g === 0 ? 'None' : `Grade ${g}` }))}
              />
              <NumberField label="Lactate after resuscitation (modified criteria)" unit="mmol/L" value={a.lactate} onChange={(v) => setA((p) => ({ ...p, lactate: v }))} min={0} max={30} />
            </>
          ) : (
            <>
              <NumberField label="INR" value={n.inr} onChange={(v) => setN((p) => ({ ...p, inr: v }))} hint=">6.5 alone meets criteria" min={0.8} max={20} />
              <SubHeading>Or any three of</SubHeading>
              <FieldGrid>
                <NumberField label="Age" unit="years" value={n.age} onChange={(v) => setN((p) => ({ ...p, age: v }))} hint="<10 or >40" min={0} max={110} />
                <NumberField label="Jaundice → encephalopathy" unit="days" value={n.days} onChange={(v) => setN((p) => ({ ...p, days: v }))} hint=">7 days" min={0} max={200} />
                <LabField label="Bilirubin" labKey="bilirubin" value={n.bili} onChange={(v) => setN((p) => ({ ...p, bili: v }))} hint=">17.5 mg/dL (300 µmol/L)" min={0.1} max={60} />
              </FieldGrid>
              <CheckRow checked={n.unfav} onChange={(v) => setN((p) => ({ ...p, unfav: v }))} label="Unfavorable etiology" description="Indeterminate cause, idiosyncratic drug reaction, halothane" />
              <p className="text-xs text-muted-foreground">INR &gt;3.5 also counts as a minor criterion.</p>
            </>
          )
        }
        result={
          <ResultPanel
            title={tab === 'apap' ? 'King’s College — acetaminophen' : 'King’s College — non-acetaminophen'}
            tone={r.met ? 'critical' : 'moderate'}
            score={r.met ? 'Criteria met' : 'Not met'}
            detail={<p>{r.detail}</p>}
          />
        }
        footer={<SourceLine text="High specificity, modest sensitivity: not meeting criteria does not mean safe — transfer ALF early to a transplant center. [@ogrady1989,acg2023alf]" />}
      />
    </div>
  );
}

/* ───────────── Alcohol-associated hepatitis ───────────── */

export function AhScores() {
  const [d, setD] = useState({ pt: '', ctrl: '12', bili: lab() });
  const [l, setL] = useState({ age: '', alb: lab(), b0: lab(), b7: lab(), cr: lab(), pt: '' });
  const pt = parseNum(d.pt);
  const ctrl = parseNum(d.ctrl);
  const b = canon('bilirubin', d.bili);
  const m = pt !== undefined && ctrl !== undefined && b !== undefined ? maddrey(pt, ctrl, b) : undefined;
  const la = parseNum(l.age);
  const lalb = canon('albumin', l.alb);
  const lb0 = canon('bilirubin', l.b0);
  const lb7 = canon('bilirubin', l.b7);
  const lcr = canon('creatinine', l.cr);
  const lpt = parseNum(l.pt);
  const li =
    la !== undefined && lalb !== undefined && lb0 !== undefined && lb7 !== undefined && lcr !== undefined && lpt !== undefined
      ? lille({ age: la, albumin: lalb, bili0: lb0, bili7: lb7, creatinine: lcr, pt: lpt })
      : undefined;
  return (
    <div className="space-y-6">
      <CalcShell
        inputs={
          <>
            <div className="flex items-center justify-between gap-2">
              <SubHeading>Day 0 · Maddrey discriminant function</SubHeading>
              <UnitToggle />
            </div>
            <FieldGrid cols={3}>
              <NumberField label="Patient PT" unit="s" value={d.pt} onChange={(v) => setD((p) => ({ ...p, pt: v }))} min={8} max={120} />
              <NumberField label="Control PT" unit="s" value={d.ctrl} onChange={(v) => setD((p) => ({ ...p, ctrl: v }))} min={8} max={20} />
              <LabField label="Bilirubin" labKey="bilirubin" value={d.bili} onChange={(v) => setD((p) => ({ ...p, bili: v }))} min={0.1} max={60} />
            </FieldGrid>
          </>
        }
        result={
          <ResultPanel
            title="Maddrey DF = 4.6 × (PT − control) + bilirubin"
            ready={!!m}
            tone={m?.severe ? 'critical' : 'moderate'}
            score={m?.df}
            label={m && (m.severe ? 'Severe (≥32)' : 'Not severe (<32)')}
            detail={
              m && (
                <p>
                  {m.severe
                    ? 'Severe AH: consider prednisolone 40 mg/day if no contraindication (active infection, GI bleeding, AKI, uncontrolled diabetes). MELD >20 is the preferred severity threshold today.'
                    : 'Supportive care: abstinence, nutrition (≥35 kcal/kg/day), screen for infection and alcohol-use-disorder treatment.'}
                </p>
              )
            }
          />
        }
      />
      <CalcShell
        inputs={
          <>
            <SubHeading>Day 7 · Lille model</SubHeading>
            <FieldGrid>
              <NumberField label="Age" unit="years" value={l.age} onChange={(v) => setL((p) => ({ ...p, age: v }))} min={18} max={100} />
              <LabField label="Albumin (day 0)" labKey="albumin" value={l.alb} onChange={(v) => setL((p) => ({ ...p, alb: v }))} min={0.8} max={6} />
              <LabField label="Bilirubin day 0" labKey="bilirubin" value={l.b0} onChange={(v) => setL((p) => ({ ...p, b0: v }))} min={0.1} max={60} />
              <LabField label="Bilirubin day 7" labKey="bilirubin" value={l.b7} onChange={(v) => setL((p) => ({ ...p, b7: v }))} min={0.1} max={60} />
              <LabField label="Creatinine" labKey="creatinine" value={l.cr} onChange={(v) => setL((p) => ({ ...p, cr: v }))} min={0.2} max={15} />
              <NumberField label="Prothrombin time" unit="s" value={l.pt} onChange={(v) => setL((p) => ({ ...p, pt: v }))} min={8} max={120} />
            </FieldGrid>
          </>
        }
        result={<ResultPanel title="Lille score" ready={!!li} tone={li?.nonResponder ? 'critical' : 'low'} score={li?.score} label={li && (li.nonResponder ? 'Non-responder' : 'Responder')} detail={li?.detail} />}
        footer={<SourceLine text="Steroid benefit is short-term (STOPAH); stop if Lille ≥0.45. Pentoxifylline is not recommended. [@maddrey1978,lille2007,stopah2015,acg2024ald]" />}
      />
    </div>
  );
}

/* ───────────── Ascites & SBP ───────────── */

export function AscitesToolkit() {
  const [s, setS] = useState({ salb: lab(), aalb: lab(), prot: '', pmn: '', cr: lab(), bun: lab(), bili: lab() });
  const sa = canon('albumin', s.salb);
  const aa = canon('albumin', s.aalb);
  const prot = parseNum(s.prot);
  const pmn = parseNum(s.pmn);
  const g = sa !== undefined && aa !== undefined ? saag(sa, aa) : undefined;
  const sbp = pmn !== undefined ? pmn >= 250 : undefined;
  const cr = canon('creatinine', s.cr);
  const bun = canon('bun', s.bun);
  const bili = canon('bilirubin', s.bili);
  const albumin = sbp && cr !== undefined && bun !== undefined && bili !== undefined ? sbpAlbuminIndicated(cr, bun, bili) : undefined;
  const saagText = !g
    ? undefined
    : g.portalHypertension
      ? prot !== undefined && prot >= 2.5
        ? 'SAAG ≥1.1 with protein ≥2.5 g/dL: post-sinusoidal portal hypertension — cardiac ascites or Budd–Chiari (early).'
        : 'SAAG ≥1.1 with low protein: portal hypertension from cirrhosis. Protein <1.5 g/dL raises SBP risk.'
      : 'SAAG <1.1: not portal hypertensive — peritoneal carcinomatosis, tuberculosis, pancreatic ascites, nephrotic syndrome, serositis.';
  return (
    <CalcShell
      inputs={
        <>
          <div className="flex items-center justify-between">
            <SubHeading>Paracentesis results</SubHeading>
            <UnitToggle />
          </div>
          <FieldGrid>
            <LabField label="Serum albumin" labKey="albumin" value={s.salb} onChange={(v) => setS((p) => ({ ...p, salb: v }))} min={0.8} max={6} />
            <LabField label="Ascitic albumin" labKey="albumin" value={s.aalb} onChange={(v) => setS((p) => ({ ...p, aalb: v }))} min={0} max={6} />
            <NumberField label="Ascitic total protein" unit="g/dL" value={s.prot} onChange={(v) => setS((p) => ({ ...p, prot: v }))} min={0} max={8} />
            <NumberField label="Ascitic neutrophils (PMN)" unit="/mm³" value={s.pmn} onChange={(v) => setS((p) => ({ ...p, pmn: v }))} min={0} max={100000} />
          </FieldGrid>
          {sbp && (
            <>
              <SubHeading>Albumin decision (SBP)</SubHeading>
              <FieldGrid cols={3}>
                <LabField label="Creatinine" labKey="creatinine" value={s.cr} onChange={(v) => setS((p) => ({ ...p, cr: v }))} min={0.2} max={15} />
                <LabField label="BUN / urea" labKey="bun" value={s.bun} onChange={(v) => setS((p) => ({ ...p, bun: v }))} min={2} max={250} />
                <LabField label="Bilirubin" labKey="bilirubin" value={s.bili} onChange={(v) => setS((p) => ({ ...p, bili: v }))} min={0.1} max={60} />
              </FieldGrid>
            </>
          )}
        </>
      }
      result={
        <div className="space-y-3">
          <ResultPanel title="SAAG" ready={!!g} tone={g?.portalHypertension ? 'moderate' : 'high'} score={g ? `${g.saag} g/dL` : undefined} detail={saagText} placeholder="Enter serum and ascitic albumin." />
          <ResultPanel
            title="Spontaneous bacterial peritonitis"
            ready={sbp !== undefined}
            placeholder="Enter the ascitic neutrophil count."
            tone={sbp ? 'critical' : 'low'}
            score={sbp ? 'SBP' : 'No SBP'}
            detail={
              sbp ? (
                <p>
                  PMN ≥250/mm³: start IV ceftriaxone (or cefotaxime) without waiting for culture.{' '}
                  {albumin === undefined
                    ? 'Enter creatinine, BUN and bilirubin for the albumin decision.'
                    : albumin
                      ? 'High-risk features present: give albumin 1.5 g/kg on day 1 and 1 g/kg on day 3.'
                      : 'No high-risk features: albumin is optional (benefit unproven in this group).'}{' '}
                  After recovery, long-term prophylaxis (e.g., ciprofloxacin or TMP–SMX).
                </p>
              ) : (
                <p>PMN &lt;250/mm³. If symptoms persist or culture grows, repeat paracentesis; ≥2 organisms or very high protein/LDH suggests secondary (surgical) peritonitis.</p>
              )
            }
          />
        </div>
      }
      footer={<SourceLine text="SAAG and SBP management per AASLD 2021; albumin trial: Sort 1999. [@runyon1992,aasld2021ascites,sort1999]" />}
    />
  );
}

/* ───────────── HRS-AKI checklist ───────────── */

const HRS_CRITERIA = [
  { id: 'ascites', text: 'Cirrhosis with ascites' },
  { id: 'aki', text: 'AKI by KDIGO: creatinine ↑ ≥0.3 mg/dL within 48 h or ≥50% from baseline within 7 days, and/or urine output ≤0.5 mL/kg/h for ≥6 h' },
  { id: 'volume', text: 'No improvement in creatinine and/or urine output within 24 h of adequate volume resuscitation (when clinically indicated)' },
  { id: 'alt', text: 'No strong evidence of an alternative cause: shock, nephrotoxic drugs, or structural kidney injury (e.g., glomerular or tubular damage)' },
] as const;

export function HrsAkiChecklist() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const met = HRS_CRITERIA.every((c) => on[c.id]);
  return (
    <CalcShell
      inputs={
        <>
          <p className="text-sm text-muted-foreground">Baseline creatinine = the lowest stable value in the previous 3 months. A mandatory 48-h albumin challenge is no longer required.</p>
          <ol className="grid gap-2">
            {HRS_CRITERIA.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setOn((p) => ({ ...p, [c.id]: !p[c.id] }))}
                  aria-pressed={!!on[c.id]}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition',
                    on[c.id] ? 'border-emerald-500/40 bg-emerald-500/[0.06]' : 'border-border bg-surface hover:bg-muted/60',
                  )}
                >
                  {on[c.id] ? <CircleCheck className="h-5 w-5 shrink-0 text-emerald-600" /> : <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />}
                  <span>
                    <span className="font-semibold">{i + 1}. </span>
                    {c.text}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </>
      }
      result={
        <ResultPanel
          title="ADQI–ICA 2024"
          tone={met ? 'critical' : 'moderate'}
          score={met ? 'HRS-AKI' : 'Not (yet) HRS-AKI'}
          detail={
            met ? (
              <ul className="list-disc space-y-1.5 pl-5 text-sm">
                <li>Start terlipressin with albumin (20–40 g/day) immediately: infusion 2–12 mg/day (preferred) or 1–2 mg IV every 6 h.</li>
                <li>Titrate if creatinine has not fallen ≥25%; stop if no improvement after 48 h at the maximum tolerated dose (maximum 14 days).</li>
                <li>Check oxygenation and volume status first: respiratory failure risk rises with volume overload and in ACLF grade 3.</li>
                <li>Norepinephrine is the alternative (ICU); midodrine + octreotide only if neither is possible.</li>
                <li>Refer for liver transplant evaluation.</li>
              </ul>
            ) : (
              <p className="text-sm">
                Meanwhile: stop diuretics, NSAIDs and other nephrotoxins; treat infection and bleeding; give volume (albumin 1–1.5 g/kg or crystalloid) only if volume status suggests it; check urine sediment.
              </p>
            )
          }
        />
      }
      footer={<SourceLine text="Revised criteria and treatment from the 2024 ADQI–ICA consensus; terlipressin efficacy and respiratory risk from CONFIRM. [@adqi2024,confirm2021,aasld2021ascites]" />}
    />
  );
}

/* ───────────── West Haven ───────────── */

const HE_ACTION = [
  'Covert: treat if it impairs daily life or driving; check for precipitants.',
  'Covert: lactulose can be considered; counsel on driving.',
  'Overt: find the precipitant (infection, bleeding, constipation, electrolytes, sedatives, dehydration) and give lactulose titrated to 2–3 soft stools/day.',
  'Overt: as grade 2, with close monitoring; consider ICU.',
  'Overt: protect the airway (ICU), lactulose via NG or enema, look hard for a precipitant.',
];

export function WestHaven() {
  const [g, setG] = useState(2);
  const tones = ['low', 'low', 'moderate', 'high', 'critical'] as const;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-1.5">
        {WEST_HAVEN.map((w, i) => (
          <button
            key={w.grade}
            type="button"
            onClick={() => setG(i)}
            aria-pressed={g === i}
            className={cn(
              'rounded-xl border px-1 py-2 text-center text-xs font-semibold transition',
              g === i ? cn(TONES[tones[i]].border, TONES[tones[i]].soft, TONES[tones[i]].text, 'ring-2 ring-current/20') : 'border-border hover:bg-muted',
            )}
          >
            {i === 0 ? 'Minimal' : `Grade ${i}`}
          </button>
        ))}
      </div>
      <div key={g} className={cn('animate-fade-up rounded-2xl border p-4', TONES[tones[g]].border, TONES[tones[g]].soft)}>
        <p className={cn('font-bold', TONES[tones[g]].text)}>{WEST_HAVEN[g].grade}</p>
        <p className="mt-1 text-[15px] leading-relaxed">{WEST_HAVEN[g].text}</p>
        <p className="mt-3 text-[15px] leading-relaxed">
          <span className="font-semibold">Action: </span>
          {HE_ACTION[g]}
        </p>
      </div>
      <SourceLine text="After a recurrence of overt HE, add rifaximin to lactulose (breakthrough HE 22% vs 46%). [@he2014,bass2010]" />
    </div>
  );
}

/* ───────────── Cirrhosis natural history ───────────── */

const STAGES = [
  { name: 'Compensated, no varices', mort: '1%', tone: 'low', act: 'Treat the cause (antivirals, alcohol abstinence, weight loss). Rule out CSPH: liver stiffness ≤15 kPa with platelets ≥150 ×10⁹/L. [@baveno7,baveno8]' },
  { name: 'Compensated with varices / CSPH', mort: '3.4%', tone: 'moderate', act: 'Non-selective beta-blocker (carvedilol preferred) to prevent decompensation — no need to screen endoscopically if already on one. [@predesci2019,baveno7]' },
  { name: 'Decompensated: ascites', mort: '20%', tone: 'high', act: 'Sodium ~2 g/day, spironolactone ± furosemide, diagnostic paracentesis, transplant referral. [@aasld2021ascites]' },
  { name: 'Decompensated: variceal bleeding', mort: '57%', tone: 'critical', act: 'Variceal bundle; secondary prophylaxis with NSBB + band ligation; pre-emptive TIPS when high-risk. [@baveno7,garciapagan2010]' },
] as const;

export function CirrhosisStages() {
  const [i, setI] = useState(0);
  const s = STAGES[i];
  return (
    <div className="space-y-4">
      <div className="relative grid grid-cols-4 gap-2">
        <div className="absolute top-5 right-[12%] left-[12%] h-1 rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500" aria-hidden />
        {STAGES.map((st, k) => (
          <button key={st.name} type="button" onClick={() => setI(k)} aria-pressed={i === k} className="relative flex flex-col items-center gap-2 text-center">
            <span
              className={cn(
                'z-10 grid h-10 w-10 place-items-center rounded-full border-4 border-card text-sm font-bold text-slate-950 transition',
                TONES[st.tone].bar,
                i === k ? 'scale-110 shadow-lg ring-4 ring-primary/25' : 'opacity-80',
              )}
            >
              {k + 1}
            </span>
            <span className={cn('text-[11px] leading-tight font-medium sm:text-xs', i === k ? 'text-foreground' : 'text-muted-foreground')}>{st.name}</span>
          </button>
        ))}
      </div>
      <div key={i} className={cn('animate-fade-up grid gap-3 rounded-2xl border p-4 sm:grid-cols-[auto_1fr]', TONES[s.tone].border, TONES[s.tone].soft)}>
        <div className="text-center sm:pr-4">
          <p className={cn('text-3xl font-bold tabular', TONES[s.tone].text)}>{s.mort}</p>
          <p className="text-xs text-muted-foreground">1-year mortality</p>
        </div>
        <p className="text-[15px] leading-relaxed">
          <RichText text={s.act} />
        </p>
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">
        <RichText text="Beyond these stages: further decompensation and **acute-on-chronic liver failure** (organ failures; 28-day mortality ~22% with one failure, ~32% with two, ~77% with three or more). If the cause is removed and decompensation resolves off therapy with recovered liver function, patients can **recompensate**. [@damico2006,canonic2013,easl2023aclf,baveno7,baveno8]" />
      </p>
    </div>
  );
}
