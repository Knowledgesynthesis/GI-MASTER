import { useState } from 'react';
import { asgeCholedocholithiasis, tg18Cholangitis, tg18Cholecystitis, type OrganDysfunction } from '@/lib/calculators/biliary';
import { cn } from '@/lib/utils';
import { CheckRow } from '@/components/ui/fields';
import { ResultPanel } from '@/components/ui/result';
import { Badge } from '@/components/ui/badge';
import { RichText } from '@/components/content/rich-text';
import { BiliaryAnatomy, type StoneSite } from '@/components/diagrams/biliary-map';
import { CalcShell, SourceLine, SubHeading } from './kit';

/* ───────────── Gallstone syndromes map ───────────── */

const SITES: (StoneSite & { syndrome: string; clue: string; workup: string; treat: string })[] = [
  {
    id: 'gb',
    x: 92,
    y: 176,
    label: 'Stone free in the gallbladder',
    syndrome: 'Asymptomatic cholelithiasis',
    clue: 'Incidental finding; no pain.',
    workup: 'None needed.',
    treat: 'No cholecystectomy for asymptomatic stones in most people — the annual risk of symptoms is low.',
  },
  {
    id: 'colic',
    x: 122,
    y: 128,
    label: 'Stone transiently blocking the cystic duct',
    syndrome: 'Biliary colic',
    clue: 'Episodic RUQ/epigastric pain, often after meals, lasting <6 h; afebrile; normal labs.',
    workup: 'Ultrasound shows stones without wall thickening or pericholecystic fluid.',
    treat: 'Elective laparoscopic cholecystectomy.',
  },
  {
    id: 'cyst',
    x: 140,
    y: 118,
    label: 'Stone impacted in the cystic duct',
    syndrome: 'Acute cholecystitis',
    clue: 'Pain >6 h, fever, Murphy sign, leukocytosis. Murphy sign alone is weak (LR+ ≈2.8). [@trowbridge2003]',
    workup: 'Ultrasound first; HIDA if equivocal (most accurate). Grade with Tokyo 2018. [@kiewiet2012,tg18cholecystitis]',
    treat: 'Antibiotics and early laparoscopic cholecystectomy (ideally within 72 h; up to 7 days of symptom onset is acceptable). Drain only if unfit for surgery. [@tg18flowchart,acdc2013,chocolate2018]',
  },
  {
    id: 'mirizzi',
    x: 166,
    y: 112,
    label: 'Stone in Hartmann’s pouch compressing the common hepatic duct',
    syndrome: 'Mirizzi syndrome',
    clue: 'Cholecystitis picture plus jaundice; common hepatic duct dilated above the stone, normal CBD below.',
    workup: 'MRCP or ERCP to define anatomy and any cholecystobiliary fistula.',
    treat: 'Surgery at an experienced center (higher bile-duct injury risk); ERCP stenting can bridge.',
  },
  {
    id: 'cbd',
    x: 174,
    y: 170,
    label: 'Stone in the common bile duct',
    syndrome: 'Choledocholithiasis',
    clue: 'Cholestatic LFTs ± jaundice; pain may be colicky.',
    workup: 'Stratify with ASGE 2019: high → ERCP; intermediate → EUS or MRCP. [@asge2019cbd]',
    treat: 'ERCP with sphincterotomy and stone extraction (or laparoscopic CBD exploration), then cholecystectomy.',
  },
  {
    id: 'chol',
    x: 182,
    y: 204,
    label: 'Obstructing CBD stone with infected bile',
    syndrome: 'Acute cholangitis',
    clue: 'Fever + jaundice + RUQ pain (Charcot triad is only ~26% sensitive). [@tg18cholangitis]',
    workup: 'Blood cultures, LFTs, ultrasound; Tokyo 2018 diagnosis and grade.',
    treat: 'Antibiotics + biliary drainage (ERCP preferred): urgent in grade III, early in grade II. [@tg18initial,asge2021cholangitis]',
  },
  {
    id: 'amp',
    x: 194,
    y: 240,
    label: 'Stone at the ampulla (passing or impacted)',
    syndrome: 'Gallstone pancreatitis',
    clue: 'Lipase >3× ULN with gallstones; an early ALT >150 U/L strongly suggests a biliary cause.',
    workup: 'Ultrasound for gallstones; no routine CT on day 1.',
    treat: 'Supportive care; ERCP only for cholangitis or persistent obstruction; same-admission cholecystectomy if mild. [@apec2020,poncho2015]',
  },
  {
    id: 'ileus',
    x: 330,
    y: 266,
    label: 'Large stone lodged in the terminal ileum',
    syndrome: 'Gallstone ileus',
    clue: 'Elderly patient with small-bowel obstruction; stone eroded through a cholecystoenteric fistula.',
    workup: 'CT: Rigler triad — pneumobilia, small-bowel obstruction, ectopic gallstone.',
    treat: 'Enterolithotomy; fistula repair can be deferred.',
  },
];

export function BiliaryMap() {
  const [sel, setSel] = useState('cyst');
  const s = SITES.find((x) => x.id === sel)!;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <BiliaryAnatomy sites={SITES} selected={sel} onSelect={setSel} />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SITES.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setSel(x.id)}
              aria-pressed={sel === x.id}
              className={cn(
                'rounded-full border px-2.5 py-1 text-xs font-medium transition',
                sel === x.id ? 'border-transparent bg-foreground text-background' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {x.syndrome}
            </button>
          ))}
        </div>
      </div>
      <div key={s.id} className="animate-fade-up space-y-3">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{s.label}</p>
        <h4 className="text-xl font-bold">{s.syndrome}</h4>
        <dl className="space-y-3 text-[15px] leading-relaxed">
          {(
            [
              ['Clinical clue', s.clue],
              ['Work-up', s.workup],
              ['Treatment', s.treat],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-muted/50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{k}</dt>
              <dd className="mt-0.5">
                <RichText text={v} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ───────────── Organ dysfunction (shared) ───────────── */

const ORGANS: [keyof OrganDysfunction, string, string][] = [
  ['cardiovascular', 'Cardiovascular', 'Hypotension needing dopamine ≥5 µg/kg/min or any norepinephrine'],
  ['neurological', 'Neurological', 'Disturbance of consciousness'],
  ['respiratory', 'Respiratory', 'PaO₂/FiO₂ <300'],
  ['renal', 'Renal', 'Oliguria or creatinine >2.0 mg/dL'],
  ['hepatic', 'Hepatic', 'PT-INR >1.5'],
  ['hematological', 'Hematological', 'Platelets <100,000/mm³'],
];

const NO_ORGANS: OrganDysfunction = { cardiovascular: false, neurological: false, respiratory: false, renal: false, hepatic: false, hematological: false };

function OrganChecks({ value, onChange }: { value: OrganDysfunction; onChange: (v: OrganDysfunction) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {ORGANS.map(([k, label, d]) => (
        <CheckRow key={k} checked={value[k]} onChange={(v) => onChange({ ...value, [k]: v })} label={label} description={d} />
      ))}
    </div>
  );
}

/* ───────────── TG18 cholecystitis ───────────── */

export function Tg18CholecystitisCalc() {
  const [s, setS] = useState({
    murphy: false,
    ruqMassPainTenderness: false,
    fever: false,
    elevatedCrp: false,
    elevatedWbc: false,
    imaging: false,
    wbcOver18: false,
    palpableMass: false,
    duration72h: false,
    markedLocalInflammation: false,
  });
  const [organs, setOrgans] = useState(NO_ORGANS);
  const c = (k: keyof typeof s, label: string, d?: string) => (
    <CheckRow checked={s[k]} onChange={(v) => setS((p) => ({ ...p, [k]: v }))} label={label} description={d} />
  );
  const r = tg18Cholecystitis({ ...s, organs });
  return (
    <CalcShell
      inputs={
        <>
          <SubHeading>A · Local signs</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('murphy', 'Murphy sign')}
            {c('ruqMassPainTenderness', 'RUQ mass, pain or tenderness')}
          </div>
          <SubHeading>B · Systemic signs</SubHeading>
          <div className="grid gap-2 sm:grid-cols-3">
            {c('fever', 'Fever')}
            {c('elevatedCrp', 'Elevated CRP')}
            {c('elevatedWbc', 'Elevated WBC')}
          </div>
          <SubHeading>C · Imaging</SubHeading>
          {c('imaging', 'Imaging characteristic of acute cholecystitis')}
          <SubHeading>Grade II features</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('wbcOver18', 'WBC >18,000/mm³')}
            {c('palpableMass', 'Palpable tender RUQ mass')}
            {c('duration72h', 'Symptoms >72 h')}
            {c('markedLocalInflammation', 'Marked local inflammation', 'Gangrenous/emphysematous, abscess, biliary peritonitis')}
          </div>
          <SubHeading>Grade III · Organ dysfunction</SubHeading>
          <OrganChecks value={organs} onChange={setOrgans} />
        </>
      }
      result={
        <ResultPanel
          title="Tokyo 2018 acute cholecystitis"
          tone={r.diagnosis === 'Not met' ? 'neutral' : r.tone}
          score={r.diagnosis === 'Not met' ? 'Criteria not met' : `${r.diagnosis} · Grade ${r.grade}`}
          detail={
            <>
              <p className="flex flex-wrap gap-1.5">
                <Badge tone={r.A ? 'low' : 'neutral'}>A {r.A ? '✓' : '–'}</Badge>
                <Badge tone={r.B ? 'low' : 'neutral'}>B {r.B ? '✓' : '–'}</Badge>
                <Badge tone={s.imaging ? 'low' : 'neutral'}>C {s.imaging ? '✓' : '–'}</Badge>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Suspected = A + B. Definite = A + B + C.</p>
              {r.diagnosis !== 'Not met' && <p className="mt-2">{r.plan}</p>}
            </>
          }
        />
      }
      footer={<SourceLine text="Tokyo Guidelines 2018 diagnostic criteria, severity grading and management flowchart. [@tg18cholecystitis,tg18flowchart]" />}
    />
  );
}

/* ───────────── TG18 cholangitis ───────────── */

export function Tg18CholangitisCalc() {
  const [s, setS] = useState({
    fever: false,
    labInflammation: false,
    jaundice: false,
    abnormalLfts: false,
    biliaryDilatation: false,
    etiologyOnImaging: false,
    wbcAbnormalII: false,
    highFever: false,
    age75: false,
    bili5: false,
    hypoalbuminemia: false,
  });
  const [organs, setOrgans] = useState(NO_ORGANS);
  const c = (k: keyof typeof s, label: string, d?: string) => (
    <CheckRow checked={s[k]} onChange={(v) => setS((p) => ({ ...p, [k]: v }))} label={label} description={d} />
  );
  const r = tg18Cholangitis({ ...s, organs });
  return (
    <CalcShell
      inputs={
        <>
          <SubHeading>A · Systemic inflammation</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('fever', 'Fever >38 °C and/or shaking chills')}
            {c('labInflammation', 'Inflammatory labs', 'WBC <4 or >10 ×10³/µL, or CRP ≥1 mg/dL')}
          </div>
          <SubHeading>B · Cholestasis</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('jaundice', 'Jaundice (bilirubin ≥2 mg/dL)')}
            {c('abnormalLfts', 'ALP, GGT, AST or ALT >1.5× ULN')}
          </div>
          <SubHeading>C · Imaging</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('biliaryDilatation', 'Biliary dilatation')}
            {c('etiologyOnImaging', 'Cause on imaging', 'Stricture, stone, stent')}
          </div>
          <SubHeading>Grade II features (need ≥2)</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('wbcAbnormalII', 'WBC >12,000 or <4,000/mm³')}
            {c('highFever', 'Temperature ≥39 °C')}
            {c('age75', 'Age ≥75')}
            {c('bili5', 'Bilirubin ≥5 mg/dL')}
            {c('hypoalbuminemia', 'Hypoalbuminemia (<0.7× lower limit)')}
          </div>
          <SubHeading>Grade III · Organ dysfunction</SubHeading>
          <OrganChecks value={organs} onChange={setOrgans} />
        </>
      }
      result={
        <ResultPanel
          title="Tokyo 2018 acute cholangitis"
          tone={r.diagnosis === 'Not met' ? 'neutral' : r.tone}
          score={r.diagnosis === 'Not met' ? 'Criteria not met' : `${r.diagnosis} · Grade ${r.grade}`}
          detail={
            <>
              <p className="flex flex-wrap gap-1.5">
                <Badge tone={r.A ? 'low' : 'neutral'}>A {r.A ? '✓' : '–'}</Badge>
                <Badge tone={r.B ? 'low' : 'neutral'}>B {r.B ? '✓' : '–'}</Badge>
                <Badge tone={r.C ? 'low' : 'neutral'}>C {r.C ? '✓' : '–'}</Badge>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Suspected = A + (B or C). Definite = A + B + C.</p>
              {r.diagnosis !== 'Not met' && <p className="mt-2">{r.plan}</p>}
            </>
          }
        />
      }
      footer={<SourceLine text="Tokyo 2018 criteria (sensitivity ~92% vs ~26% for Charcot triad); drainage timing per TG18 and ASGE 2021. [@tg18cholangitis,tg18initial,asge2021cholangitis]" />}
    />
  );
}

/* ───────────── ASGE 2019 CBD stone ───────────── */

export function AsgeCbdCalc() {
  const [s, setS] = useState({ cbdStoneOnImaging: false, cholangitis: false, bilirubinOver4: false, dilatedCbd: false, abnormalLiverTests: false, ageOver55: false });
  const c = (k: keyof typeof s, label: string, d?: string) => (
    <CheckRow checked={s[k]} onChange={(v) => setS((p) => ({ ...p, [k]: v }))} label={label} description={d} />
  );
  const r = asgeCholedocholithiasis(s);
  return (
    <CalcShell
      inputs={
        <>
          <SubHeading>High-probability predictors</SubHeading>
          <div className="grid gap-2">
            {c('cbdStoneOnImaging', 'CBD stone seen on ultrasound or cross-sectional imaging')}
            {c('cholangitis', 'Clinical ascending cholangitis')}
          </div>
          <SubHeading>Combined predictor</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('bilirubinOver4', 'Total bilirubin >4 mg/dL')}
            {c('dilatedCbd', 'Dilated CBD (>6 mm with gallbladder in situ)')}
          </div>
          <SubHeading>Intermediate predictors</SubHeading>
          <div className="grid gap-2 sm:grid-cols-2">
            {c('abnormalLiverTests', 'Abnormal liver tests')}
            {c('ageOver55', 'Age >55')}
          </div>
        </>
      }
      result={
        <ResultPanel
          title="Probability of choledocholithiasis"
          tone={r.tone}
          score={r.risk}
          detail={
            <>
              <p>{r.plan}</p>
              <p className="mt-2 text-sm text-muted-foreground">High: stone on imaging, cholangitis, or bilirubin &gt;4 mg/dL + dilated CBD. Intermediate: abnormal LFTs, age &gt;55 or dilated CBD alone.</p>
            </>
          }
        />
      }
      footer={<SourceLine text="ASGE 2019 risk stratification; diagnostic ERCP is avoided because of its complication rate. [@asge2019cbd]" />}
    />
  );
}

/* ───────────── Imaging accuracy ───────────── */

const TESTS = [
  { name: 'Cholescintigraphy (HIDA)', sens: 96, spec: 90 },
  { name: 'MRI', sens: 85, spec: 81 },
  { name: 'Ultrasound', sens: 81, spec: 83 },
];

export function ImagingAccuracy() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {TESTS.map((t) => {
          const lrp = t.sens / (100 - t.spec);
          const lrn = (100 - t.sens) / t.spec;
          return (
            <div key={t.name} className="rounded-2xl border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground tabular">
                  LR+ {lrp.toFixed(1)} · LR− {lrn.toFixed(2)}
                </p>
              </div>
              {(
                [
                  ['Sensitivity', t.sens, 'bg-sky-500'],
                  ['Specificity', t.spec, 'bg-violet-500'],
                ] as const
              ).map(([k, v, cls]) => (
                <div key={k} className="mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{k}</span>
                    <span className="font-semibold text-foreground tabular">{v}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-muted">
                    <div className={cn('h-full rounded-full', cls)} style={{ width: `${v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <p className="text-sm leading-relaxed text-foreground/85">
        <RichText text="Ultrasound stays first-line: it is fast, cheap, shows stones, the bile duct and alternative diagnoses. HIDA is the most accurate test when ultrasound is equivocal. At the bedside, no single finding settles the diagnosis — a positive Murphy sign has an LR+ of only ≈2.8. [@kiewiet2012,trowbridge2003,tg18cholecystitis]" />
      </p>
    </div>
  );
}
