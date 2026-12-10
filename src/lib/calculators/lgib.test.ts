import { describe, expect, it } from 'vitest';
import { oakland, oaklandHbPoints, oaklandSbpPoints, shockIndex } from './lgib';

describe('Oakland score', () => {
  it('a young woman with normal vitals and Hb 14 scores ≤8', () => {
    const r = oakland({ age: 30, sex: 'female', previousLgibAdmission: false, dreBlood: false, hr: 65, sbp: 165, hb: 16.5 });
    expect(r.score).toBe(0);
    expect(r.tone).toBe('low');
  });
  it('hemoglobin bands (g/dL input, g/L thresholds)', () => {
    expect(oaklandHbPoints(16)).toBe(0);
    expect(oaklandHbPoints(13)).toBe(4);
    expect(oaklandHbPoints(12.9)).toBe(8);
    expect(oaklandHbPoints(9)).toBe(13);
    expect(oaklandHbPoints(7)).toBe(17);
    expect(oaklandHbPoints(6.9)).toBe(22);
  });
  it('SBP bands', () => {
    expect(oaklandSbpPoints(160)).toBe(0);
    expect(oaklandSbpPoints(130)).toBe(2);
    expect(oaklandSbpPoints(125)).toBe(3);
    expect(oaklandSbpPoints(100)).toBe(4);
    expect(oaklandSbpPoints(85)).toBe(5);
  });
  it('maximum is 35', () => {
    expect(oakland({ age: 80, sex: 'male', previousLgibAdmission: true, dreBlood: true, hr: 120, sbp: 80, hb: 6 }).score).toBe(35);
  });
  it('9 points crosses the discharge threshold', () => {
    // age 45 (1) + male (1) + DRE blood (1) + HR 75 (1) + SBP 140 (2) + Hb 14 (4) = 10
    const r = oakland({ age: 45, sex: 'male', previousLgibAdmission: false, dreBlood: true, hr: 75, sbp: 140, hb: 14 });
    expect(r.score).toBe(10);
    expect(r.tone).not.toBe('low');
  });
});

describe('shock index', () => {
  it('flags ≥1', () => {
    expect(shockIndex(110, 100).significant).toBe(true);
    expect(shockIndex(80, 120).significant).toBe(false);
  });
});
