/**
 * Lab unit handling. Calculators always work in conventional US units (canonical);
 * inputs can be typed in SI and are converted on the fly.
 */
import { parseNum, round } from './utils';

export type UnitSystem = 'US' | 'SI';

export interface LabUnit {
  us: string;
  si: string;
  /** multiply a US value by this to get SI */
  toSI: number;
  /** display precision */
  dp: { US: number; SI: number };
}

export const LAB_UNITS = {
  bilirubin: { us: 'mg/dL', si: 'µmol/L', toSI: 17.1, dp: { US: 1, SI: 0 } },
  creatinine: { us: 'mg/dL', si: 'µmol/L', toSI: 88.4, dp: { US: 2, SI: 0 } },
  /** BUN (mg/dL) -> urea (mmol/L) */
  bun: { us: 'mg/dL', si: 'mmol/L', toSI: 0.357, dp: { US: 0, SI: 1 } },
  hemoglobin: { us: 'g/dL', si: 'g/L', toSI: 10, dp: { US: 1, SI: 0 } },
  albumin: { us: 'g/dL', si: 'g/L', toSI: 10, dp: { US: 1, SI: 0 } },
  crp: { us: 'mg/dL', si: 'mg/L', toSI: 10, dp: { US: 1, SI: 0 } },
  acetaminophen: { us: 'µg/mL', si: 'µmol/L', toSI: 6.62, dp: { US: 0, SI: 0 } },
} as const satisfies Record<string, LabUnit>;

export type LabKey = keyof typeof LAB_UNITS;

export const toCanonical = (key: LabKey, value: number, system: UnitSystem) =>
  system === 'SI' ? value / LAB_UNITS[key].toSI : value;

export const fromCanonical = (key: LabKey, value: number, system: UnitSystem) =>
  system === 'SI' ? value * LAB_UNITS[key].toSI : value;

export const unitLabel = (key: LabKey, system: UnitSystem) =>
  system === 'SI' ? LAB_UNITS[key].si : LAB_UNITS[key].us;

/** A lab value remembers the unit system it was typed in, so toggling units never corrupts it. */
export interface LabValue {
  raw: string;
  sys: UnitSystem;
}

export const lab = (raw: string | number = '', sys: UnitSystem = 'US'): LabValue => ({ raw: String(raw), sys });

export function labToCanonical(key: LabKey, v: LabValue): number | undefined {
  const n = parseNum(v.raw);
  return n === undefined ? undefined : toCanonical(key, n, v.sys);
}

export function labDisplay(key: LabKey, v: LabValue, sys: UnitSystem): string {
  if (v.sys === sys) return v.raw;
  const c = labToCanonical(key, v);
  if (c === undefined) return v.raw;
  return String(round(fromCanonical(key, c, sys), LAB_UNITS[key].dp[sys]));
}

/** Format a canonical value for display in the chosen system, with unit. */
export function formatLab(key: LabKey, canonical: number, sys: UnitSystem) {
  return `${round(fromCanonical(key, canonical, sys), LAB_UNITS[key].dp[sys])} ${unitLabel(key, sys)}`;
}
