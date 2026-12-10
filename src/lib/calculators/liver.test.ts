import { describe, expect, it } from 'vitest';
import { apapNomogram, childPugh, kingsApap, kingsNonApap, lftPattern, lille, maddrey, meld3, nomogramLine, saag, sbpAlbuminIndicated } from './liver';

describe('R ratio', () => {
  it('hepatocellular', () => {
    expect(lftPattern({ alt: 900, altUln: 33, alp: 130, alpUln: 120 }).pattern).toBe('hepatocellular');
  });
  it('cholestatic', () => {
    expect(lftPattern({ alt: 60, altUln: 33, alp: 480, alpUln: 120 }).pattern).toBe('cholestatic');
  });
  it('mixed', () => {
    const r = lftPattern({ alt: 120, altUln: 30, alp: 240, alpUln: 120 });
    expect(r.r).toBe(2);
    expect(r.pattern).toBe('cholestatic'); // R exactly 2 → cholestatic
    expect(lftPattern({ alt: 150, altUln: 30, alp: 200, alpUln: 120 }).pattern).toBe('mixed');
  });
  it('normal and isolated bilirubin', () => {
    expect(lftPattern({ alt: 20, altUln: 33, alp: 80, alpUln: 120 }).pattern).toBe('normal');
    expect(lftPattern({ alt: 20, altUln: 33, alp: 80, alpUln: 120, bili: 2.4, biliUln: 1.2 }).pattern).toBe('isolated-bilirubin');
  });
  it("flags >1000, alcohol pattern and Hy's law", () => {
    const f = (x: Parameters<typeof lftPattern>[0]) => lftPattern(x).flags.map((y) => y.id);
    expect(f({ alt: 2400, altUln: 33, ast: 2100, alp: 110, alpUln: 120 })).toContain('over1000');
    expect(f({ alt: 60, altUln: 33, ast: 180, alp: 130, alpUln: 120 })).toContain('alcohol');
    expect(f({ alt: 400, altUln: 33, alp: 150, alpUln: 120, bili: 4, biliUln: 1.2 })).toContain('hys-law');
  });
});

describe('MELD 3.0', () => {
  const normal = { female: false, bilirubin: 1, sodium: 137, inr: 1, creatinine: 1, albumin: 3.5, dialysis: false };
  it('floors at 6 (male) / 7 (female)', () => {
    expect(meld3(normal).score).toBe(6);
    expect(meld3({ ...normal, female: true }).score).toBe(7);
  });
  it('matches the published equation for a worked example', () => {
    // ln3=1.0986 ln2=0.6931 → 29.51 → 30
    const r = meld3({ female: false, bilirubin: 3, sodium: 130, inr: 2, creatinine: 2, albumin: 2.5, dialysis: false });
    expect(r.raw).toBeCloseTo(29.51, 1);
    expect(r.score).toBe(30);
  });
  it('applies bounds (Na 125–137, albumin 1.5–3.5, creatinine ≤3, dialysis → 3)', () => {
    const a = meld3({ ...normal, sodium: 110 });
    const b = meld3({ ...normal, sodium: 125 });
    expect(a.score).toBe(b.score);
    expect(meld3({ ...normal, creatinine: 6 }).score).toBe(meld3({ ...normal, creatinine: 3 }).score);
    expect(meld3({ ...normal, creatinine: 1, dialysis: true }).score).toBe(meld3({ ...normal, creatinine: 3 }).score);
    expect(meld3({ ...normal, albumin: 0.8 }).score).toBe(meld3({ ...normal, albumin: 1.5 }).score);
  });
  it('caps at 40', () => {
    expect(meld3({ female: true, bilirubin: 40, sodium: 120, inr: 6, creatinine: 5, albumin: 1.5, dialysis: true }).score).toBe(40);
  });
});

describe('Child–Pugh', () => {
  it('class A minimum, C maximum', () => {
    expect(childPugh({ bilirubin: 1, albumin: 4, inr: 1.1, ascites: 'none', encephalopathy: 'none' }).cls).toBe('A');
    expect(childPugh({ bilirubin: 5, albumin: 2.5, inr: 2.5, ascites: 'moderate-severe', encephalopathy: 'grade-3-4' }).score).toBe(15);
  });
  it('boundaries: bilirubin 2–3 = 2, albumin 2.8–3.5 = 2, INR 1.7–2.3 = 2', () => {
    const r = childPugh({ bilirubin: 3, albumin: 2.8, inr: 2.3, ascites: 'mild', encephalopathy: 'grade-1-2' });
    expect(r.score).toBe(10);
    expect(r.cls).toBe('C');
  });
});

describe("King's College", () => {
  it('APAP: pH <7.30 alone meets criteria', () => {
    expect(kingsApap({ ph: 7.25, heGrade: 0 }).met).toBe(true);
  });
  it('APAP: triad requires all three', () => {
    expect(kingsApap({ inr: 7, creatinine: 3.5, heGrade: 3 }).met).toBe(true);
    expect(kingsApap({ inr: 7, creatinine: 3.5, heGrade: 2 }).met).toBe(false);
  });
  it('non-APAP: INR >6.5 alone, or ≥3 minor criteria', () => {
    expect(kingsNonApap({ inr: 7, unfavorableEtiology: false }).met).toBe(true);
    expect(kingsNonApap({ inr: 4, age: 45, unfavorableEtiology: true, jaundiceToHeDays: 3 }).met).toBe(true);
    expect(kingsNonApap({ inr: 4, age: 30, unfavorableEtiology: false, jaundiceToHeDays: 3 }).met).toBe(false);
  });
});

describe('Acetaminophen nomogram', () => {
  it('treatment line is 150 at 4 h and halves every 4 h', () => {
    expect(nomogramLine(4)).toBe(150);
    expect(nomogramLine(8)).toBe(75);
    expect(nomogramLine(12)).toBe(37.5);
  });
  it('classifies levels', () => {
    expect(apapNomogram(4, 160).treat).toBe(true);
    expect(apapNomogram(4, 140).treat).toBe(false);
    expect(apapNomogram(8, 160).highRisk).toBe(true);
    expect(apapNomogram(2, 300).applicable).toBe(false);
    expect(apapNomogram(30, 5).treat).toBe(true);
  });
});

describe('Alcohol-associated hepatitis', () => {
  it('Maddrey DF', () => {
    expect(maddrey(20, 12, 8).df).toBeCloseTo(44.8, 1);
    expect(maddrey(14, 12, 5).severe).toBe(false);
  });
  it('Lille: improving bilirubin → responder; rising → non-responder', () => {
    const responder = lille({ age: 45, albumin: 3.0, bili0: 15, bili7: 7, creatinine: 0.9, pt: 18 });
    const nonResponder = lille({ age: 55, albumin: 2.4, bili0: 20, bili7: 24, creatinine: 1.8, pt: 26 });
    expect(responder.nonResponder).toBe(false);
    expect(nonResponder.nonResponder).toBe(true);
    expect(responder.score).toBeGreaterThan(0);
    expect(nonResponder.score).toBeLessThan(1);
  });
});

describe('Ascites helpers', () => {
  it('SAAG ≥1.1 = portal hypertension', () => {
    expect(saag(3.2, 1.1).portalHypertension).toBe(true);
    expect(saag(3.0, 2.2).portalHypertension).toBe(false);
  });
  it('albumin indication in SBP', () => {
    expect(sbpAlbuminIndicated(0.9, 20, 2)).toBe(false);
    expect(sbpAlbuminIndicated(1.2, 20, 2)).toBe(true);
  });
});
