/**
 * Verifies every DOI in src/content/sources.ts against Crossref and reports
 * title/year mismatches. Run: npm run verify:sources (needs network).
 */
import { SOURCES } from '../src/content/sources.ts';

const norm = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const words = (s: string) => new Set(norm(s).split(' ').filter((w) => w.length > 3));

async function fetchWork(doi: string) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
        headers: { 'User-Agent': 'gi-master-reference-check/1.0' },
      });
      if (res.status === 404) return null;
      if (res.ok) return (await res.json()).message as { title?: string[]; issued?: { 'date-parts': number[][] }; 'container-title'?: string[] };
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
  }
  throw new Error(`Crossref unreachable for ${doi}`);
}

let problems = 0;
for (const s of Object.values(SOURCES)) {
  if (!s.doi) {
    console.log(`·  ${s.id}: no DOI (${s.pmid ? `PMID ${s.pmid}` : 'no PMID'})`);
    continue;
  }
  const w = await fetchWork(s.doi);
  if (!w) {
    problems++;
    console.log(`✗  ${s.id}: DOI not found ${s.doi}`);
    continue;
  }
  const title = w.title?.[0] ?? '';
  const a = words(title);
  const b = words(s.title);
  const overlap = [...b].filter((x) => a.has(x)).length / Math.max(1, Math.min(a.size, b.size));
  const year = w.issued?.['date-parts']?.[0]?.[0];
  const yearOk = !year || Math.abs(year - s.year) <= 1;
  if (overlap < 0.6 || !yearOk) {
    problems++;
    console.log(`✗  ${s.id}: mismatch (overlap ${overlap.toFixed(2)}, year ${year} vs ${s.year})\n     crossref: ${title}\n     ours:     ${s.title}`);
  } else {
    console.log(`✓  ${s.id}`);
  }
  await new Promise((r) => setTimeout(r, 150));
}
console.log(problems ? `\n${problems} problem(s)` : '\nAll DOIs verified');
process.exit(problems ? 1 : 0);
