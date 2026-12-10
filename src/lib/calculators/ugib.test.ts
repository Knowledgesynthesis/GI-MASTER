import { describe, expect, it } from 'vitest';
import { aims65, bunPoints, glasgowBlatchford, hbPoints, rockall, sbpPoints, FORREST } from './ugib';

const base = { bun: 10, hb: 14, sex: 'male' as const, sbp: 130, hr: 80, melena: false, syncope: false, hepaticDisease: false, cardiacFailure: false };

describe('Glasgow–Blatchford', () => {
  it('scores 0 for a normal patient', () => {
    const r = glasgowBlatchford(base);
    expect(r.score).toBe(0);
    expect(r.tone).toBe('low');
  });
  it('BUN bands match urea mmol/L × 2.8 cut-offs', () => {
    expect(bunPoints(18.1)).toBe(0);
    expect(bunPoints(18.2)).toBe(2);
    expect(bunPoints(22.4)).toBe(3);
    expect(bunPoints(27.9)).toBe(3);
    expect(bunPoints(28)).toBe(4);
    expect(bunPoints(69.9)).toBe(4);
    expect(bunPoints(70)).toBe(6);
  });
  it('hemoglobin bands differ by sex', () => {
    expect(hbPoints(12.5, 'male')).toBe(1);
    expect(hbPoints(11, 'male')).toBe(3);
    expect(hbPoints(9.9, 'male')).toBe(6);
    expect(hbPoints(12.5, 'female')).toBe(0);
    expect(hbPoints(11, 'female')).toBe(1);
    expect(hbPoints(9.9, 'female')).toBe(6);
  });
  it('systolic bands', () => {
    expect(sbpPoints(110)).toBe(0);
    expect(sbpPoints(105)).toBe(1);
    expect(sbpPoints(95)).toBe(2);
    expect(sbpPoints(89)).toBe(3);
  });
  it('maximum score is 23', () => {
    const r = glasgowBlatchford({ bun: 80, hb: 8, sex: 'male', sbp: 80, hr: 120, melena: true, syncope: true, hepaticDisease: true, cardiacFailure: true });
    expect(r.score).toBe(23);
    expect(r.tone).toBe('critical');
  });
  it('GBS 1 is still low risk; GBS 2 is not', () => {
    expect(glasgowBlatchford({ ...base, melena: true }).tone).toBe('low');
    expect(glasgowBlatchford({ ...base, syncope: true }).tone).toBe('moderate');
  });
});

describe('AIMS65', () => {
  it('counts each factor', () => {
    expect(aims65({ albuminLow: false, inrHigh: false, alteredMentalStatus: false, sbpLow: false, age65: false }).score).toBe(0);
    expect(aims65({ albuminLow: true, inrHigh: true, alteredMentalStatus: true, sbpLow: true, age65: true }).score).toBe(5);
  });
});

describe('Rockall', () => {
  it('computes pre-endoscopy and complete scores', () => {
    const r = rockall({ age: 82, shock: 'hypotension', comorbidity: 'renal-liver-malignancy', diagnosis: 'upper-gi-malignancy', stigmata: 'major' });
    expect(r.score).toBe(11);
    expect(r.preEndoscopy).toBe(7);
    expect(r.tone).toBe('critical');
  });
  it('young, stable Mallory–Weiss = 0', () => {
    expect(rockall({ age: 30, shock: 'none', comorbidity: 'none', diagnosis: 'mallory-weiss-or-none', stigmata: 'none-or-dark-spot' }).score).toBe(0);
  });
});

describe('Forrest table', () => {
  it('rebleeding risk falls from Ia to III', () => {
    const risks = FORREST.map((f) => f.rebleed);
    expect([...risks].sort((a, b) => b - a)).toEqual(risks);
  });
});
