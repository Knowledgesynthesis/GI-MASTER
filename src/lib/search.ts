export type SearchKind = 'page' | 'module' | 'section' | 'tool' | 'term' | 'case';

export interface SearchItem {
  kind: SearchKind;
  title: string;
  subtitle?: string;
  to: string;
  keywords?: string;
}

/** Lowercase, strip accents and typographic quotes so "Kings" finds "King’s". */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’'`´]/g, '')
    .replace(/[–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Remove inline markup (**bold**, [@citations]) from content strings. */
export const plain = (s: string) => s.replace(/\s*\[@[^\]]+\]/g, '').replace(/\*\*/g, '');

const KIND_WEIGHT: Record<SearchKind, number> = { tool: 6, module: 6, page: 5, section: 4, term: 3, case: 3 };

/**
 * Every query token must appear in the title, subtitle or keywords.
 * Ranking favours title prefix > title word-start > title substring > other fields.
 */
export function searchItems(items: SearchItem[], query: string, limit = 40): SearchItem[] {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(' ').filter(Boolean);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    const title = normalize(item.title);
    const rest = normalize(`${item.subtitle ?? ''} ${item.keywords ?? ''}`);
    let score = 0;
    let ok = true;
    for (const t of tokens) {
      if (title.startsWith(t)) score += 12;
      else if (title.includes(` ${t}`)) score += 9;
      else if (title.includes(t)) score += 6;
      else if (rest.includes(t)) score += 2;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (title === q) score += 30;
    else if (title.startsWith(q)) score += 15;
    score += KIND_WEIGHT[item.kind];
    scored.push({ item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.item.title.length - b.item.title.length)
    .slice(0, limit)
    .map((s) => s.item);
}
