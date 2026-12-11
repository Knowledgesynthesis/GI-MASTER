import { describe, expect, it } from 'vitest';
import { citedIds } from './cite';

describe('citedIds', () => {
  it('collects single and grouped citations', () => {
    expect([...citedIds('A [@x] and B [@y, z].')]).toEqual(['x', 'y', 'z']);
  });
  it('returns an empty set for plain text', () => {
    expect(citedIds('No citations, **bold** only.').size).toBe(0);
  });
});
