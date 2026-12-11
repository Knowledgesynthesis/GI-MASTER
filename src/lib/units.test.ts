import { describe, expect, it } from 'vitest';
import { formatLab, lab, labDisplay, labToCanonical, toCanonical } from './units';

describe('units', () => {
  it('converts SI to canonical', () => {
    expect(toCanonical('bilirubin', 171, 'SI')).toBeCloseTo(10);
    expect(toCanonical('creatinine', 88.4, 'SI')).toBeCloseTo(1);
    expect(toCanonical('hemoglobin', 120, 'SI')).toBeCloseTo(12);
  });
  it('keeps typed values stable across unit toggles', () => {
    const v = lab('2.5', 'US');
    expect(labDisplay('bilirubin', v, 'US')).toBe('2.5');
    expect(labDisplay('bilirubin', v, 'SI')).toBe('43');
    expect(labToCanonical('bilirubin', v)).toBe(2.5);
  });
  it('urea and BUN', () => {
    expect(labToCanonical('bun', lab('10', 'SI'))).toBeCloseTo(28, 0);
    expect(formatLab('bun', 28, 'SI')).toBe('10 mmol/L');
  });
  it('rejects blanks', () => {
    expect(labToCanonical('albumin', lab(''))).toBeUndefined();
  });
});
