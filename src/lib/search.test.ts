import { describe, expect, it } from 'vitest';
import { normalize, plain, searchItems, type SearchItem } from './search';

const items: SearchItem[] = [
  { kind: 'tool', title: 'King’s College criteria', to: '/tools/kings', keywords: 'ALF transplant' },
  { kind: 'tool', title: 'Glasgow–Blatchford score', to: '/tools/gbs', keywords: 'GBS discharge' },
  { kind: 'term', title: 'Melena', subtitle: 'Black, tarry stool', to: '/glossary' },
  { kind: 'section', title: 'Variceal bleeding', subtitle: 'Upper GI Bleeding', to: '/modules/upper-gi-bleed#variceal' },
];

describe('search', () => {
  it('normalizes accents, quotes and dashes', () => {
    expect(normalize('King’s  Café–Test')).toBe('kings cafe test');
  });
  it('strips inline markup', () => {
    expect(plain('Use **GBS** [@esge2026,stanley2017] first')).toBe('Use GBS first');
  });
  it('matches across typographic variants', () => {
    expect(searchItems(items, 'kings')[0].to).toBe('/tools/kings');
    expect(searchItems(items, 'glasgow blatchford')[0].to).toBe('/tools/gbs');
  });
  it('requires every token and searches keywords', () => {
    expect(searchItems(items, 'gbs')[0].to).toBe('/tools/gbs');
    expect(searchItems(items, 'gbs melena')).toHaveLength(0);
  });
  it('ranks title hits above keyword hits', () => {
    const r = searchItems(
      [
        { kind: 'term', title: 'Hematemesis', subtitle: 'vomiting blood, see melena', to: 'a' },
        { kind: 'term', title: 'Melena', to: 'b' },
      ],
      'melena',
    );
    expect(r.map((x) => x.to)).toEqual(['b', 'a']);
  });
  it('returns nothing for an empty query', () => {
    expect(searchItems(items, '   ')).toEqual([]);
  });
});
