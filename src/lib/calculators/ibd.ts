import type { Tone } from './types';

/* Truelove & Witts (1955) severity for ulcerative colitis */
export interface TrueloveWittsInput {
  bloodyStools: number; // per day
  hr: number;
  tempC: number;
  hb: number; // g/dL
  esrOrCrpHigh: boolean; // ESR >30 mm/h (CRP >30 mg/L commonly substituted)
}

export function trueloveWitts(i: TrueloveWittsInput) {
  const systemic = {
    tachycardia: i.hr > 90,
    fever: i.tempC > 37.8,
    anemia: i.hb < 10.5,
    inflammation: i.esrOrCrpHigh,
  };
  const systemicCount = Object.values(systemic).filter(Boolean).length;
  let severity: 'Mild' | 'Moderate' | 'Severe (ASUC)';
  if (i.bloodyStools >= 6 && systemicCount >= 1) severity = 'Severe (ASUC)';
  else if (i.bloodyStools < 4 && systemicCount === 0) severity = 'Mild';
  else severity = 'Moderate';
  const tone: Tone = severity === 'Mild' ? 'low' : severity === 'Moderate' ? 'moderate' : 'critical';
  const detail =
    severity === 'Severe (ASUC)'
      ? 'Acute severe UC: admit. Stool C. difficile testing, flexible sigmoidoscopy with biopsies (CMV), IV corticosteroids, pharmacologic VTE prophylaxis, avoid opioids/anticholinergics/NSAIDs. Reassess on day 3.'
      : severity === 'Moderate'
        ? 'Moderate activity: outpatient management usually possible; escalate early to advanced therapy if moderate–severe or steroid-dependent.'
        : 'Mild activity: optimized oral + rectal 5-ASA.';
  return { severity, tone, systemic, systemicCount, detail };
}

/* Oxford/Travis day-3 criteria: >8 stools, or 3–8 stools with CRP >45 mg/L → ~85% colectomy */
export function oxfordDay3(stools: number, crpMgL: number) {
  const highRisk = stools > 8 || (stools >= 3 && crpMgL > 45);
  return {
    highRisk,
    detail: highRisk
      ? 'Day-3 failure: ~85% needed colectomy in the original cohort. Start rescue therapy (infliximab or ciclosporin) now and involve colorectal surgery.'
      : 'Responding to IV steroids so far — continue and reassess daily.',
  };
}

/** Fecal calprotectin (µg/g) interpretation in a patient with chronic GI symptoms. */
export function calprotectin(value: number) {
  if (value < 50) return { tone: 'low' as Tone, text: '<50 µg/g: IBD very unlikely (≤1% probability when CRP also normal). Consider IBS or microscopic colitis.' };
  if (value <= 200) return { tone: 'moderate' as Tone, text: '50–200 µg/g: grey zone — repeat in 2–6 weeks off NSAIDs/PPIs, or investigate if alarm features.' };
  return { tone: 'high' as Tone, text: '>200 µg/g: significant intestinal inflammation — ileocolonoscopy with biopsies.' };
}
