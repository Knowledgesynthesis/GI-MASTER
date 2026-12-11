import { pts, sum, type ScoreResult, type Tone } from './types';

/* ------------------------------------------------------------------ */
/* Glasgow–Blatchford score (Blatchford 2000; GBS ≤1 = outpatient per ACG 2021 / ESGE 2026) */
/* ------------------------------------------------------------------ */
export interface GbsInput {
  bun: number; // mg/dL
  hb: number; // g/dL
  sex: 'male' | 'female';
  sbp: number; // mmHg
  hr: number; // bpm
  melena: boolean;
  syncope: boolean;
  hepaticDisease: boolean;
  cardiacFailure: boolean;
}

export function bunPoints(bun: number) {
  if (bun >= 70) return 6;
  if (bun >= 28) return 4;
  if (bun >= 22.4) return 3;
  if (bun >= 18.2) return 2;
  return 0;
}

export function hbPoints(hb: number, sex: 'male' | 'female') {
  if (sex === 'male') {
    if (hb < 10) return 6;
    if (hb < 12) return 3;
    if (hb < 13) return 1;
    return 0;
  }
  if (hb < 10) return 6;
  if (hb < 12) return 1;
  return 0;
}

export function sbpPoints(sbp: number) {
  if (sbp < 90) return 3;
  if (sbp < 100) return 2;
  if (sbp < 110) return 1;
  return 0;
}

export function glasgowBlatchford(i: GbsInput): ScoreResult {
  const breakdown = [
    ...pts('BUN', bunPoints(i.bun)),
    ...pts('Hemoglobin', hbPoints(i.hb, i.sex)),
    ...pts('Systolic BP', sbpPoints(i.sbp)),
    ...pts('Pulse ≥100', i.hr >= 100 ? 1 : 0),
    ...pts('Melena', i.melena ? 1 : 0),
    ...pts('Syncope', i.syncope ? 2 : 0),
    ...pts('Hepatic disease', i.hepaticDisease ? 2 : 0),
    ...pts('Cardiac failure', i.cardiacFailure ? 2 : 0),
  ];
  const score = sum(breakdown);
  let tone: Tone = 'low';
  let label = 'Very low risk';
  let detail =
    'GBS ≤1: very low risk of needing transfusion, endoscopic therapy or surgery, or of death. Suitable for outpatient management with early outpatient endoscopy if otherwise well.';
  if (score >= 2 && score <= 6) {
    tone = 'moderate';
    label = 'Not low risk — admit';
    detail = 'Admit, resuscitate, and arrange endoscopy within 24 hours of presentation.';
  } else if (score >= 7) {
    tone = score >= 12 ? 'critical' : 'high';
    label = score >= 12 ? 'Very high risk' : 'High risk';
    detail =
      'High likelihood of needing transfusion or endoscopic hemostasis. Resuscitate first, endoscopy within 24 h; earlier only if unstable despite resuscitation (urgent ≤6 h did not reduce mortality even at GBS ≥12).';
  }
  return { score, max: 23, tone, label, detail, breakdown };
}

/* ------------------------------------------------------------------ */
/* AIMS65 (Saltzman 2011) — in-hospital mortality                      */
/* ------------------------------------------------------------------ */
export interface Aims65Input {
  albuminLow: boolean; // < 3.0 g/dL
  inrHigh: boolean; // > 1.5
  alteredMentalStatus: boolean;
  sbpLow: boolean; // ≤ 90
  age65: boolean; // ≥ 65
}

export function aims65(i: Aims65Input): ScoreResult {
  const breakdown = [
    ...pts('Albumin <3.0 g/dL', i.albuminLow ? 1 : 0),
    ...pts('INR >1.5', i.inrHigh ? 1 : 0),
    ...pts('Altered mental status', i.alteredMentalStatus ? 1 : 0),
    ...pts('SBP ≤90 mmHg', i.sbpLow ? 1 : 0),
    ...pts('Age ≥65', i.age65 ? 1 : 0),
  ];
  const score = sum(breakdown);
  const tone: Tone = score === 0 ? 'low' : score === 1 ? 'moderate' : score <= 3 ? 'high' : 'critical';
  const label = score === 0 ? 'Lowest mortality' : score >= 2 ? 'High mortality risk' : 'Elevated mortality risk';
  const detail =
    score === 0
      ? 'In the derivation cohort, in-hospital mortality was 0.3% with no risk factors.'
      : `Mortality rises steeply with each factor (0.3% with none vs 31.8% with all five in derivation). Use for prognosis, not for discharge decisions — GBS is better for identifying low-risk patients.`;
  return { score, max: 5, tone, label, detail, breakdown };
}

/* ------------------------------------------------------------------ */
/* Complete Rockall score (Rockall 1996) — post-endoscopy              */
/* ------------------------------------------------------------------ */
export interface RockallInput {
  age: number;
  shock: 'none' | 'tachycardia' | 'hypotension';
  comorbidity: 'none' | 'major' | 'renal-liver-malignancy';
  diagnosis: 'mallory-weiss-or-none' | 'other' | 'upper-gi-malignancy';
  stigmata: 'none-or-dark-spot' | 'major';
}

export function rockall(i: RockallInput): ScoreResult & { preEndoscopy: number } {
  const age = i.age >= 80 ? 2 : i.age >= 60 ? 1 : 0;
  const shock = i.shock === 'hypotension' ? 2 : i.shock === 'tachycardia' ? 1 : 0;
  const comorb = i.comorbidity === 'renal-liver-malignancy' ? 3 : i.comorbidity === 'major' ? 2 : 0;
  const dx = i.diagnosis === 'upper-gi-malignancy' ? 2 : i.diagnosis === 'other' ? 1 : 0;
  const srh = i.stigmata === 'major' ? 2 : 0;
  const breakdown = [
    ...pts('Age', age),
    ...pts('Shock', shock),
    ...pts('Comorbidity', comorb),
    ...pts('Endoscopic diagnosis', dx),
    ...pts('Stigmata of recent hemorrhage', srh),
  ];
  const score = sum(breakdown);
  const tone: Tone = score <= 2 ? 'low' : score <= 4 ? 'moderate' : score <= 7 ? 'high' : 'critical';
  const label = score <= 2 ? 'Low risk' : score <= 7 ? 'Intermediate–high risk' : 'Very high risk';
  const detail =
    score <= 2
      ? 'Complete Rockall ≤2: low risk of rebleeding and death.'
      : score >= 8
        ? 'Complete Rockall ≥8: mortality ~40% in the derivation cohort.'
        : 'Mortality risk rises with each point; Rockall predicts death better than need for intervention.';
  return { score, max: 11, tone, label, detail, breakdown, preEndoscopy: age + shock + comorb };
}

/* ------------------------------------------------------------------ */
/* Forrest classification — rebleeding risk without endoscopic therapy */
/* (Laine & Peterson NEJM 1994) and ESGE 2026 action                    */
/* ------------------------------------------------------------------ */
export const FORREST = [
  {
    id: 'Ia',
    name: 'Spurting bleeding',
    rebleed: 55,
    risk: 'high' as Tone,
    action:
      'Endoscopic hemostasis: dilute epinephrine + a second modality (thermal or clip), OR over-the-scope clip monotherapy, OR hemostatic forceps.',
  },
  {
    id: 'Ib',
    name: 'Oozing bleeding',
    rebleed: 55,
    risk: 'high' as Tone,
    action: 'As for Ia. Never epinephrine alone; topical powders are rescue, not first-line monotherapy.',
  },
  {
    id: 'IIa',
    name: 'Non-bleeding visible vessel',
    rebleed: 43,
    risk: 'high' as Tone,
    action: 'Thermal, mechanical (TTS or OTS clip) or sclerosant — each alone or with epinephrine.',
  },
  {
    id: 'IIb',
    name: 'Adherent clot',
    rebleed: 22,
    risk: 'moderate' as Tone,
    action: 'Remove clot (if expertise allows) and treat underlying stigmata; high-dose PPI either way.',
  },
  {
    id: 'IIc',
    name: 'Flat pigmented spot',
    rebleed: 10,
    risk: 'low' as Tone,
    action: 'No endoscopic therapy. Standard oral PPI; consider early discharge.',
  },
  {
    id: 'III',
    name: 'Clean base',
    rebleed: 5,
    risk: 'low' as Tone,
    action: 'No endoscopic therapy. Oral PPI, early feeding, early discharge if otherwise low risk.',
  },
] as const;
