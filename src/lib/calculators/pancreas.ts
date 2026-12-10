import { pts, sum, type ScoreResult, type Tone } from './types';

/* SIRS (≥2 criteria). Persistent SIRS >48 h predicts organ failure and death in AP. */
export interface SirsInput {
  tempC?: number;
  hr?: number;
  rr?: number;
  paco2?: number; // mmHg
  wbc?: number; // ×10³/µL
  bandsOver10?: boolean;
}

export function sirs(i: SirsInput) {
  const criteria = {
    temperature: i.tempC !== undefined && (i.tempC > 38 || i.tempC < 36),
    heartRate: i.hr !== undefined && i.hr > 90,
    respiratory: (i.rr !== undefined && i.rr > 20) || (i.paco2 !== undefined && i.paco2 < 32),
    wbc: (i.wbc !== undefined && (i.wbc > 12 || i.wbc < 4)) || Boolean(i.bandsOver10),
  };
  const count = Object.values(criteria).filter(Boolean).length;
  return { count, present: count >= 2, criteria };
}

/* BISAP (Wu 2008). Mortality <1% at 0 → >20% at 5; ≥3 = high risk. */
export interface BisapInput {
  bunOver25: boolean;
  impairedMentalStatus: boolean; // GCS < 15
  sirs: boolean;
  ageOver60: boolean;
  pleuralEffusion: boolean;
}

export function bisap(i: BisapInput): ScoreResult {
  const breakdown = [
    ...pts('BUN >25 mg/dL', i.bunOver25 ? 1 : 0),
    ...pts('Impaired mental status', i.impairedMentalStatus ? 1 : 0),
    ...pts('SIRS', i.sirs ? 1 : 0),
    ...pts('Age >60', i.ageOver60 ? 1 : 0),
    ...pts('Pleural effusion', i.pleuralEffusion ? 1 : 0),
  ];
  const score = sum(breakdown);
  const high = score >= 3;
  return {
    score,
    max: 5,
    tone: high ? (score >= 4 ? 'critical' : 'high') : score === 2 ? 'moderate' : 'low',
    label: high ? 'High risk' : 'Lower risk',
    detail: high
      ? 'BISAP ≥3: markedly higher risk of organ failure and in-hospital death (>15% in pooled data). Monitor in a high-dependency setting; reassess fluids and organ function closely.'
      : 'BISAP 0–2: in-hospital mortality <2%. Still reassess at 24–48 h — severity is defined by organ failure, not by any admission score.',
    breakdown,
  };
}

/* Modified Marshall score (revised Atlanta 2012). Organ failure = ≥2 in any system. */
export type CvStatus = 'normal' | 'fluid-responsive' | 'not-fluid-responsive' | 'ph-below-7.3' | 'ph-below-7.2';

export interface MarshallInput {
  pfRatio?: number; // PaO2/FiO2
  creatinine?: number; // mg/dL
  cv: CvStatus;
}

export function marshallRespiratory(pf: number) {
  if (pf > 400) return 0;
  if (pf > 300) return 1;
  if (pf > 200) return 2;
  if (pf > 101) return 3;
  return 4;
}

export function marshallRenal(cr: number) {
  if (cr < 1.4) return 0;
  if (cr < 1.9) return 1;
  if (cr < 3.6) return 2;
  if (cr <= 4.9) return 3;
  return 4;
}

export function marshallCv(cv: CvStatus) {
  return { normal: 0, 'fluid-responsive': 1, 'not-fluid-responsive': 2, 'ph-below-7.3': 3, 'ph-below-7.2': 4 }[cv];
}

export function marshall(i: MarshallInput) {
  const respiratory = i.pfRatio === undefined ? 0 : marshallRespiratory(i.pfRatio);
  const renal = i.creatinine === undefined ? 0 : marshallRenal(i.creatinine);
  const cardiovascular = marshallCv(i.cv);
  const organs = { respiratory, renal, cardiovascular };
  const failing = (Object.keys(organs) as (keyof typeof organs)[]).filter((k) => organs[k] >= 2);
  return { organs, failing, organFailure: failing.length > 0, multiOrgan: failing.length > 1 };
}

/* Revised Atlanta severity (Banks 2013) */
export interface AtlantaInput {
  organFailure: 'none' | 'transient' | 'persistent'; // transient <48 h, persistent >48 h
  localComplications: boolean;
  systemicComplication: boolean; // exacerbation of pre-existing comorbidity
}

export function atlantaSeverity(i: AtlantaInput): { grade: 'Mild' | 'Moderately severe' | 'Severe'; tone: Tone; detail: string } {
  if (i.organFailure === 'persistent')
    return {
      grade: 'Severe',
      tone: 'critical',
      detail: 'Persistent organ failure (>48 h): mortality reported as high as 36–50%, worst when infected necrosis follows. ICU-level care.',
    };
  if (i.organFailure === 'transient' || i.localComplications || i.systemicComplication)
    return {
      grade: 'Moderately severe',
      tone: 'high',
      detail: 'Transient organ failure (<48 h) and/or local or systemic complications without persistent organ failure. Low mortality but longer stays and possible interventions.',
    };
  return {
    grade: 'Mild',
    tone: 'low',
    detail: 'No organ failure and no local/systemic complications. Usually resolves within a week; mortality is rare.',
  };
}

/* Revised Atlanta local collections: time × necrosis → name */
export function collectionName(weeks: '<4' | '≥4', necrosis: boolean) {
  if (!necrosis) return weeks === '<4' ? 'Acute peripancreatic fluid collection (APFC)' : 'Pancreatic pseudocyst';
  return weeks === '<4' ? 'Acute necrotic collection (ANC)' : 'Walled-off necrosis (WON)';
}
