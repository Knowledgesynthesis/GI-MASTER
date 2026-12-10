import { clamp, round } from '../utils';
import { sum, type ScoreResult, type Tone } from './types';

/* ------------------------------------------------------------------ */
/* Liver test pattern: R ratio (ACG 2021 DILI; ACG 2017 liver chemistries) */
/* ------------------------------------------------------------------ */
export interface LftInput {
  alt: number;
  altUln: number;
  ast?: number;
  alp: number;
  alpUln: number;
  bili?: number; // mg/dL
  biliUln?: number; // mg/dL
}

export type LftPattern = 'normal' | 'hepatocellular' | 'mixed' | 'cholestatic' | 'isolated-bilirubin';

export interface LftResult {
  r: number | null;
  pattern: LftPattern;
  altX: number;
  alpX: number;
  flags: { id: string; tone: Tone; text: string }[];
}

export function lftPattern(i: LftInput): LftResult {
  const altX = i.alt / i.altUln;
  const alpX = i.alp / i.alpUln;
  const biliX = i.bili !== undefined && i.biliUln ? i.bili / i.biliUln : undefined;
  const flags: LftResult['flags'] = [];
  let pattern: LftPattern;
  let r: number | null = null;

  if (altX <= 1 && alpX <= 1) {
    pattern = biliX !== undefined && biliX > 1 ? 'isolated-bilirubin' : 'normal';
  } else {
    r = altX / alpX;
    pattern = r >= 5 ? 'hepatocellular' : r <= 2 ? 'cholestatic' : 'mixed';
  }

  const maxAminotransferase = Math.max(i.alt, i.ast ?? 0);
  if (maxAminotransferase > 1000)
    flags.push({
      id: 'over1000',
      tone: 'critical',
      text: 'Aminotransferases >1000 U/L: think ischemic hepatitis, acetaminophen, acute viral (A/B/E, HSV), autoimmune, Wilson, Budd–Chiari — or a passed common bile duct stone (transient spike).',
    });
  if (i.ast !== undefined && i.alt > 0 && i.ast / i.alt >= 2 && i.ast < 500)
    flags.push({
      id: 'alcohol',
      tone: 'moderate',
      text: 'AST:ALT ≥2 with AST <500 U/L favors alcohol-associated liver disease (AST rarely exceeds ~400 in alcohol-associated hepatitis).',
    });
  if (biliX !== undefined && altX > 3 && biliX > 2 && alpX < 2)
    flags.push({
      id: 'hys-law',
      tone: 'critical',
      text: "Hy's law pattern (ALT >3×ULN + bilirubin >2×ULN without marked ALP rise): in drug-induced liver injury this carries ~10% risk of death or transplant — stop the suspect drug and check INR.",
    });
  if (pattern === 'isolated-bilirubin')
    flags.push({
      id: 'isolated-bili',
      tone: 'neutral',
      text: 'Isolated hyperbilirubinemia: fractionate. Unconjugated → Gilbert syndrome or hemolysis; conjugated → evaluate for cholestasis/hepatobiliary disease.',
    });
  return { r: r === null ? null : round(r, 2), pattern, altX: round(altX, 2), alpX: round(alpX, 2), flags };
}

/* ------------------------------------------------------------------ */
/* MELD 3.0 (Kim 2021) — OPTN allocation since 2023                     */
/* ------------------------------------------------------------------ */
export interface Meld3Input {
  female: boolean;
  bilirubin: number; // mg/dL
  sodium: number; // mmol/L
  inr: number;
  creatinine: number; // mg/dL
  albumin: number; // g/dL
  dialysis: boolean; // ≥2 sessions or ≥24 h CVVHD in the past week
}

export function meld3(i: Meld3Input) {
  const bili = Math.max(1, i.bilirubin);
  const inr = Math.max(1, i.inr);
  const cr = i.dialysis ? 3 : clamp(i.creatinine, 1, 3);
  const na = clamp(i.sodium, 125, 137);
  const alb = clamp(i.albumin, 1.5, 3.5);
  const lnB = Math.log(bili);
  const lnC = Math.log(cr);
  const raw =
    1.33 * (i.female ? 1 : 0) +
    4.56 * lnB +
    0.82 * (137 - na) -
    0.24 * (137 - na) * lnB +
    9.09 * Math.log(inr) +
    11.14 * lnC +
    1.85 * (3.5 - alb) -
    1.83 * (3.5 - alb) * lnC +
    6;
  const score = clamp(Math.round(raw), 6, 40);
  const tone: Tone = score < 15 ? 'low' : score < 20 ? 'moderate' : score < 30 ? 'high' : 'critical';
  const detail =
    score < 15
      ? 'MELD 3.0 <15: transplant usually offers no survival benefit yet — but refer anyone with decompensation regardless of score.'
      : score < 30
        ? 'MELD 3.0 ≥15: refer for liver transplant evaluation. Short-term mortality climbs steeply above 20.'
        : 'MELD 3.0 ≥30: very high 90-day waitlist mortality — expedite transplant evaluation.';
  return { score, raw: round(raw, 2), tone, detail };
}

/* ------------------------------------------------------------------ */
/* Child–Turcotte–Pugh                                                  */
/* ------------------------------------------------------------------ */
export interface ChildPughInput {
  bilirubin: number; // mg/dL
  albumin: number; // g/dL
  inr: number;
  ascites: 'none' | 'mild' | 'moderate-severe';
  encephalopathy: 'none' | 'grade-1-2' | 'grade-3-4';
}

export function childPugh(i: ChildPughInput): ScoreResult & { cls: 'A' | 'B' | 'C' } {
  const b = i.bilirubin < 2 ? 1 : i.bilirubin <= 3 ? 2 : 3;
  const a = i.albumin > 3.5 ? 1 : i.albumin >= 2.8 ? 2 : 3;
  const n = i.inr < 1.7 ? 1 : i.inr <= 2.3 ? 2 : 3;
  const as = { none: 1, mild: 2, 'moderate-severe': 3 }[i.ascites];
  const he = { none: 1, 'grade-1-2': 2, 'grade-3-4': 3 }[i.encephalopathy];
  const breakdown = [
    { label: 'Bilirubin', points: b },
    { label: 'Albumin', points: a },
    { label: 'INR', points: n },
    { label: 'Ascites', points: as },
    { label: 'Encephalopathy', points: he },
  ];
  const score = sum(breakdown);
  const cls = score <= 6 ? 'A' : score <= 9 ? 'B' : 'C';
  return {
    score,
    max: 15,
    cls,
    tone: cls === 'A' ? 'low' : cls === 'B' ? 'moderate' : 'critical',
    label: `Child–Pugh ${cls}`,
    detail:
      cls === 'A'
        ? 'Class A (5–6): well-compensated.'
        : cls === 'B'
          ? 'Class B (7–9): significant functional compromise. With variceal bleeding, B8–9 plus active bleeding at endoscopy qualifies for pre-emptive TIPS.'
          : 'Class C (10–15): decompensated. With variceal bleeding, C10–13 qualifies for pre-emptive TIPS within 72 h (ideally 24 h).',
    breakdown,
  };
}

/* ------------------------------------------------------------------ */
/* King's College Criteria (O'Grady 1989; lactate modification)          */
/* ------------------------------------------------------------------ */
export interface KccApapInput {
  ph?: number; // arterial pH after resuscitation
  inr?: number;
  creatinine?: number; // mg/dL
  heGrade: 0 | 1 | 2 | 3 | 4;
  lactate?: number; // mmol/L after fluid resuscitation
}

export function kingsApap(i: KccApapInput) {
  const phMet = i.ph !== undefined && i.ph < 7.3;
  const triad = (i.inr ?? 0) > 6.5 && (i.creatinine ?? 0) > 3.4 && i.heGrade >= 3;
  const lactateMet = i.lactate !== undefined && i.lactate > 3.0;
  return {
    met: phMet || triad,
    phMet,
    triad,
    lactateMet,
    detail:
      phMet || triad
        ? 'Meets King’s College criteria: high mortality without transplant — list urgently at a transplant center.'
        : lactateMet
          ? 'Criteria not met, but lactate >3.0 mmol/L after resuscitation (modified criteria) signals poor prognosis — discuss with transplant center now.'
          : 'Criteria not met. Reassess at least every 12 h; deterioration can be rapid.',
  };
}

export interface KccNonApapInput {
  inr?: number;
  age?: number;
  unfavorableEtiology: boolean; // indeterminate, idiosyncratic drug, halothane
  jaundiceToHeDays?: number;
  bilirubin?: number; // mg/dL
}

export function kingsNonApap(i: KccNonApapInput) {
  const inrAlone = (i.inr ?? 0) > 6.5;
  const minor = [
    i.age !== undefined && (i.age < 10 || i.age > 40),
    i.unfavorableEtiology,
    (i.jaundiceToHeDays ?? 0) > 7,
    (i.inr ?? 0) > 3.5,
    (i.bilirubin ?? 0) > 17.5,
  ].filter(Boolean).length;
  const met = inrAlone || minor >= 3;
  return {
    met,
    inrAlone,
    minor,
    detail: met
      ? 'Meets King’s College criteria for non-acetaminophen ALF: list for transplant.'
      : `${minor}/5 minor criteria (need 3, or INR >6.5 alone). Keep reassessing; transfer early.`,
  };
}

/* ------------------------------------------------------------------ */
/* Acetaminophen (Rumack–Matthew) — US treatment line 150 µg/mL at 4 h  */
/* High-risk "300-line" per 2023 US/Canada consensus                    */
/* ------------------------------------------------------------------ */
export const nomogramLine = (hours: number, at4h = 150) => at4h * 2 ** (-(hours - 4) / 4);

export function apapNomogram(hours: number, level: number) {
  if (hours < 4)
    return { applicable: false, treat: false, highRisk: false, text: 'Too early: levels before 4 h are uninterpretable. Draw a 4-hour level (start NAC if it will be delayed beyond 8 h post-ingestion).' };
  if (hours > 24)
    return { applicable: false, treat: true, highRisk: false, text: 'Beyond 24 h (or repeated ingestion) the nomogram does not apply: give NAC if acetaminophen is >20 µg/mL or AST/ALT are abnormal; when in doubt, treat.' };
  const line = nomogramLine(hours);
  const treat = level >= line;
  const highRisk = level >= nomogramLine(hours, 300);
  return {
    applicable: true,
    treat,
    highRisk,
    line: round(line, 1),
    text: highRisk
      ? 'Above the 300-line (high-risk): start NAC now and call toxicology — a higher NAC dose may be warranted. Hemodialysis if ≥900 µg/mL with acidosis or altered mental status.'
      : treat
        ? 'On/above the 150 treatment line: start IV NAC.'
        : 'Below the treatment line after a single acute ingestion with a known time: NAC not indicated (re-check if timing is uncertain or ALT rises).',
  };
}

/* ------------------------------------------------------------------ */
/* Alcohol-associated hepatitis: Maddrey DF and Lille model             */
/* ------------------------------------------------------------------ */
export function maddrey(ptPatient: number, ptControl: number, bilirubin: number) {
  const df = 4.6 * (ptPatient - ptControl) + bilirubin;
  return { df: round(df, 1), severe: df >= 32 };
}

export interface LilleInput {
  age: number;
  albumin: number; // g/dL (day 0)
  bili0: number; // mg/dL (day 0)
  bili7: number; // mg/dL (day 7)
  creatinine: number; // mg/dL
  pt: number; // seconds
}

export function lille(i: LilleInput) {
  const albGL = i.albumin * 10;
  const b0 = i.bili0 * 17.1;
  const b7 = i.bili7 * 17.1;
  const renal = i.creatinine > 1.3 ? 1 : 0;
  const R = 3.19 - 0.101 * i.age + 0.147 * albGL + 0.0165 * (b0 - b7) - 0.206 * renal - 0.0065 * b0 - 0.0096 * i.pt;
  const score = Math.exp(-R) / (1 + Math.exp(-R));
  return {
    score: round(score, 3),
    nonResponder: score >= 0.45,
    detail:
      score >= 0.45
        ? 'Lille ≥0.45: non-response — stop corticosteroids (continuing adds infection risk without survival benefit); consider early transplant referral in selected patients.'
        : 'Lille <0.45: responder — complete 28 days of prednisolone.',
  };
}

/* Serum–ascites albumin gradient */
export const saag = (serumAlbumin: number, ascitesAlbumin: number) => {
  const g = round(serumAlbumin - ascitesAlbumin, 2);
  return { saag: g, portalHypertension: g >= 1.1 };
};

/** AASLD 2021: give albumin with antibiotics in SBP when Cr >1 mg/dL, BUN >30 mg/dL or bilirubin >4 mg/dL. */
export function sbpAlbuminIndicated(creatinine: number, bun: number, bilirubin: number) {
  return creatinine > 1 || bun > 30 || bilirubin > 4;
}

export const WEST_HAVEN = [
  { grade: 'Minimal (covert)', text: 'Normal exam; abnormal psychometric/neurophysiological tests only. Impairs driving and work.' },
  { grade: 'Grade 1 (covert)', text: 'Trivial lack of awareness, euphoria or anxiety, shortened attention span, impaired addition/subtraction, altered sleep rhythm.' },
  { grade: 'Grade 2 (overt)', text: 'Lethargy or apathy, disorientation for time, obvious personality change, inappropriate behavior, asterixis.' },
  { grade: 'Grade 3 (overt)', text: 'Somnolence to semi-stupor but responsive to stimuli; confused, grossly disoriented, bizarre behavior.' },
  { grade: 'Grade 4 (overt)', text: 'Coma — unresponsive even to painful stimuli. Protect the airway.' },
] as const;
