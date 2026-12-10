import { describe, expect, it } from 'vitest';
import { calprotectin, oxfordDay3, trueloveWitts } from './ibd';
import { hpRegimen, hpTestAdvice } from './hpylori';

describe('Truelove & Witts', () => {
  it('severe needs ≥6 bloody stools and ≥1 systemic sign', () => {
    expect(trueloveWitts({ bloodyStools: 7, hr: 96, tempC: 37, hb: 12, esrOrCrpHigh: false }).severity).toBe('Severe (ASUC)');
    expect(trueloveWitts({ bloodyStools: 7, hr: 80, tempC: 37, hb: 12, esrOrCrpHigh: false }).severity).toBe('Moderate');
    expect(trueloveWitts({ bloodyStools: 2, hr: 70, tempC: 36.8, hb: 13, esrOrCrpHigh: false }).severity).toBe('Mild');
  });
});

describe('Oxford day 3', () => {
  it('>8 stools or 3–8 with CRP >45', () => {
    expect(oxfordDay3(9, 10).highRisk).toBe(true);
    expect(oxfordDay3(5, 50).highRisk).toBe(true);
    expect(oxfordDay3(5, 30).highRisk).toBe(false);
    expect(oxfordDay3(2, 80).highRisk).toBe(false);
  });
});

describe('Calprotectin', () => {
  it('bands', () => {
    expect(calprotectin(30).tone).toBe('low');
    expect(calprotectin(120).tone).toBe('moderate');
    expect(calprotectin(600).tone).toBe('high');
  });
});

describe('H. pylori test readiness', () => {
  it('PPI use makes tests not ready', () => {
    const r = hpTestAdvice({ purpose: 'diagnosis', ppiWithin2Weeks: true, antibioticsOrBismuthWithin4Weeks: false, endoscopyIndicated: false, activeBleeding: false });
    expect(r.ready).toBe(false);
  });
  it('test of cure too early', () => {
    const r = hpTestAdvice({ purpose: 'test-of-cure', ppiWithin2Weeks: false, antibioticsOrBismuthWithin4Weeks: false, endoscopyIndicated: false, activeBleeding: false, weeksSinceTreatment: 2 });
    expect(r.ready).toBe(false);
    expect(r.avoid[0]).toMatch(/Serology/);
  });
});

describe('H. pylori regimen (ACG 2024)', () => {
  const naive = { history: 'naive' as const, priorBqt: false, priorClarithromycin: false, penicillinAllergy: false, clarithromycinSusceptibility: 'unknown' as const, levofloxacinSusceptible: false };
  it('treatment-naive → BQT preferred, rifabutin and vonoprazan dual as alternatives, no empiric clarithromycin', () => {
    const r = hpRegimen(naive);
    expect(r.options[0].name).toMatch(/bismuth quadruple/i);
    expect(r.options.map((o) => o.name).join()).toMatch(/Rifabutin/);
    expect(r.options.map((o) => o.name).join()).toMatch(/Vonoprazan/);
    expect(r.options.some((o) => /Clarithromycin/.test(o.name))).toBe(false);
  });
  it('penicillin allergy removes amoxicillin regimens', () => {
    const r = hpRegimen({ ...naive, penicillinAllergy: true });
    expect(r.options).toHaveLength(1);
  });
  it('prior BQT failure → rifabutin triple preferred', () => {
    const r = hpRegimen({ ...naive, history: 'experienced', priorBqt: true });
    expect(r.options[0].name).toMatch(/Rifabutin/);
    expect(r.options[0].strength).toBe('Preferred');
  });
  it('all regimens are 14 days', () => {
    expect(hpRegimen(naive).options.every((o) => o.days === 14)).toBe(true);
  });
});
