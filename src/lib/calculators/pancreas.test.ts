import { describe, expect, it } from 'vitest';
import { atlantaSeverity, bisap, collectionName, marshall, marshallRenal, marshallRespiratory, sirs } from './pancreas';

describe('SIRS', () => {
  it('needs ≥2 criteria', () => {
    expect(sirs({ tempC: 38.5 }).present).toBe(false);
    expect(sirs({ tempC: 38.5, hr: 110 }).present).toBe(true);
    expect(sirs({ paco2: 30, wbc: 3 }).count).toBe(2);
  });
  it('ignores missing values', () => {
    expect(sirs({}).count).toBe(0);
  });
});

describe('BISAP', () => {
  it('≥3 is high risk', () => {
    expect(bisap({ bunOver25: true, impairedMentalStatus: false, sirs: true, ageOver60: true, pleuralEffusion: false }).label).toBe('High risk');
    expect(bisap({ bunOver25: true, impairedMentalStatus: false, sirs: true, ageOver60: false, pleuralEffusion: false }).label).toBe('Lower risk');
  });
});

describe('Modified Marshall', () => {
  it('respiratory bands', () => {
    expect(marshallRespiratory(450)).toBe(0);
    expect(marshallRespiratory(350)).toBe(1);
    expect(marshallRespiratory(250)).toBe(2);
    expect(marshallRespiratory(150)).toBe(3);
    expect(marshallRespiratory(90)).toBe(4);
  });
  it('renal bands', () => {
    expect(marshallRenal(1.2)).toBe(0);
    expect(marshallRenal(1.5)).toBe(1);
    expect(marshallRenal(2.5)).toBe(2);
    expect(marshallRenal(4)).toBe(3);
    expect(marshallRenal(5.5)).toBe(4);
  });
  it('organ failure = score ≥2 in any system', () => {
    expect(marshall({ pfRatio: 280, creatinine: 1, cv: 'normal' }).organFailure).toBe(true);
    expect(marshall({ pfRatio: 350, creatinine: 1.6, cv: 'fluid-responsive' }).organFailure).toBe(false);
    expect(marshall({ pfRatio: 180, creatinine: 2, cv: 'not-fluid-responsive' }).multiOrgan).toBe(true);
  });
});

describe('Revised Atlanta', () => {
  it('classifies severity', () => {
    expect(atlantaSeverity({ organFailure: 'none', localComplications: false, systemicComplication: false }).grade).toBe('Mild');
    expect(atlantaSeverity({ organFailure: 'none', localComplications: true, systemicComplication: false }).grade).toBe('Moderately severe');
    expect(atlantaSeverity({ organFailure: 'transient', localComplications: false, systemicComplication: false }).grade).toBe('Moderately severe');
    expect(atlantaSeverity({ organFailure: 'persistent', localComplications: false, systemicComplication: false }).grade).toBe('Severe');
  });
  it('names collections', () => {
    expect(collectionName('<4', false)).toMatch(/APFC/);
    expect(collectionName('≥4', false)).toMatch(/pseudocyst/i);
    expect(collectionName('<4', true)).toMatch(/ANC/);
    expect(collectionName('≥4', true)).toMatch(/WON/);
  });
});
