import { pts, sum, type ScoreResult } from './types';

/* Oakland score (Oakland 2017; ≤8 → ~95% probability of safe discharge; cited by ACG 2023 / BSG 2019) */
export interface OaklandInput {
  age: number;
  sex: 'male' | 'female';
  previousLgibAdmission: boolean;
  dreBlood: boolean;
  hr: number;
  sbp: number;
  hb: number; // g/dL
}

export function oaklandAgePoints(age: number) {
  return age >= 70 ? 2 : age >= 40 ? 1 : 0;
}
export function oaklandHrPoints(hr: number) {
  return hr >= 110 ? 3 : hr >= 90 ? 2 : hr >= 70 ? 1 : 0;
}
export function oaklandSbpPoints(sbp: number) {
  if (sbp >= 160) return 0;
  if (sbp >= 130) return 2;
  if (sbp >= 120) return 3;
  if (sbp >= 90) return 4;
  return 5;
}
/** Hemoglobin in g/dL; the original bands are in g/L (36–69, 70–89, 90–109, 110–129, 130–159, ≥160). */
export function oaklandHbPoints(hbGdl: number) {
  const g = hbGdl * 10;
  if (g >= 160) return 0;
  if (g >= 130) return 4;
  if (g >= 110) return 8;
  if (g >= 90) return 13;
  if (g >= 70) return 17;
  return 22;
}

export function oakland(i: OaklandInput): ScoreResult {
  const breakdown = [
    ...pts('Age', oaklandAgePoints(i.age)),
    ...pts('Male sex', i.sex === 'male' ? 1 : 0),
    ...pts('Previous LGIB admission', i.previousLgibAdmission ? 1 : 0),
    ...pts('Blood on rectal exam', i.dreBlood ? 1 : 0),
    ...pts('Heart rate', oaklandHrPoints(i.hr)),
    ...pts('Systolic BP', oaklandSbpPoints(i.sbp)),
    ...pts('Hemoglobin', oaklandHbPoints(i.hb)),
  ];
  const score = sum(breakdown);
  const low = score <= 8;
  return {
    score,
    max: 35,
    tone: low ? 'low' : score <= 15 ? 'moderate' : 'high',
    label: low ? 'Low risk — consider discharge' : 'Admit',
    detail: low
      ? 'Oakland ≤8: ~95% probability of safe discharge (no rebleeding, transfusion, intervention, readmission or death). Discharge with urgent outpatient colonoscopy if clinically appropriate.'
      : 'Above the discharge threshold. Admit; if bleeding is ongoing and hemodynamically significant, CT angiography first.',
    breakdown,
  };
}

/** Shock index = HR / SBP. ≥1 suggests hemodynamically significant (likely active) bleeding. */
export function shockIndex(hr: number, sbp: number) {
  const si = hr / sbp;
  return { si, significant: si >= 1 };
}
