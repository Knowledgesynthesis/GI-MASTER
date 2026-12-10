import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MODULES } from './modules';
import { SOURCES } from './sources';
import { TRIALS } from './trials';
import { TOOLS, isToolId } from './tools';
import { QUESTIONS } from './questions';
import { FLASHCARDS } from './flashcards';
import { GLOSSARY } from './glossary';
import { CASES } from './cases';
import { COUNTS } from './counts';
import { slugify } from './slug';
import type { Block, ModuleContent, ModuleId } from './types';
import ugib from './modules/ugib';
import lgib from './modules/lgib';
import pud from './modules/pud';
import biliary from './modules/biliary';
import pancreatitis from './modules/pancreatitis';
import liver from './modules/liver';
import ibd from './modules/ibd';

const CONTENT: Record<ModuleId, ModuleContent> = { ugib, lgib, pud, biliary, pancreatitis, liver, ibd };
const CITE = /\[@([^\]]+)\]/g;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) && !/\.test\.ts$/.test(f) ? [p] : [];
  });
}

/** Every citation written anywhere in content, widgets or pages. */
const files = ['src/content', 'src/components/widgets', 'src/pages'].flatMap((d) => walk(d)).filter((f) => !f.endsWith('types.ts'));
const citations = files.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(CITE)].map((m) => ({ file: f, ids: m[1].split(',').map((s) => s.trim()) })));

describe('citations', () => {
  it('finds citations to check', () => {
    expect(citations.length).toBeGreaterThan(300);
  });
  it('every [@id] resolves to a source', () => {
    const bad = citations.flatMap((c) => c.ids.filter((id) => !SOURCES[id]).map((id) => `${id} in ${c.file}`));
    expect(bad).toEqual([]);
  });
  it('every source is cited somewhere', () => {
    const used = new Set(citations.flatMap((c) => c.ids));
    for (const t of Object.values(TRIALS)) used.add(t.source);
    const unused = Object.keys(SOURCES).filter((id) => !used.has(id));
    expect(unused).toEqual([]);
  });
  it('sources have DOIs or PMIDs and sane years', () => {
    for (const s of Object.values(SOURCES)) {
      expect(s.doi || s.pmid || s.url, s.id).toBeTruthy();
      expect(s.year, s.id).toBeGreaterThan(1950);
      expect(s.year, s.id).toBeLessThanOrEqual(2026);
    }
  });
});

const blocksOf = (c: ModuleContent): Block[] => c.sections.flatMap((s) => s.blocks);

describe('modules', () => {
  it.each(MODULES.map((m) => [m.id, m] as const))('%s matches its metadata', (id, meta) => {
    const c = CONTENT[id];
    expect(c.id).toBe(id);
    expect(c.sections.length).toBe(meta.sectionCount);
    expect(new Set(c.sections.map((s) => s.id)).size).toBe(c.sections.length);
    expect(c.keyPoints.length).toBeGreaterThanOrEqual(4);
    for (const s of c.sections) expect(s.blocks.length, s.id).toBeGreaterThan(0);
  });
  it('widget and trial blocks reference real tools and trials', () => {
    for (const c of Object.values(CONTENT)) {
      for (const b of blocksOf(c)) {
        if (b.type === 'widget') expect(isToolId(b.id), b.id).toBe(true);
        if (b.type === 'trials') for (const t of b.ids) expect(TRIALS[t], t).toBeDefined();
        if (b.type === 'table') for (const r of b.rows) expect(r.length, b.caption).toBe(b.head.length);
      }
    }
  });
  it('every tool is taught inside a module', () => {
    const embedded = new Set(Object.values(CONTENT).flatMap((c) => blocksOf(c).flatMap((b) => (b.type === 'widget' ? [b.id] : []))));
    expect(TOOLS.map((t) => t.id).filter((id) => !embedded.has(id))).toEqual([]);
  });
  it('every trial is shown somewhere', () => {
    const shown = new Set(Object.values(CONTENT).flatMap((c) => blocksOf(c).flatMap((b) => (b.type === 'trials' ? b.ids : []))));
    expect(Object.keys(TRIALS).filter((id) => !shown.has(id))).toEqual([]);
  });
});

describe('question bank', () => {
  it('has unique ids and valid answers', () => {
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
    for (const q of QUESTIONS) {
      expect(q.options.length, q.id).toBeGreaterThanOrEqual(4);
      expect(q.options.length, q.id).toBeLessThanOrEqual(5);
      expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options.length);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.options.length);
      expect(q.explanation.length, q.id).toBeGreaterThan(40);
      expect(q.sources.length, q.id).toBeGreaterThan(0);
      for (const s of q.sources) expect(SOURCES[s], `${q.id}: ${s}`).toBeDefined();
      expect(/\boption [A-E]\b|\b[A-E]\) /.test(q.explanation), `${q.id} refers to an option letter`).toBe(false);
    }
  });
  it('covers every module with at least 8 questions', () => {
    for (const m of MODULES) expect(QUESTIONS.filter((q) => q.module === m.id).length, m.id).toBeGreaterThanOrEqual(8);
  });
});

describe('cases', () => {
  it('are well formed', () => {
    expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
    for (const c of CASES) {
      expect(c.stages.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.takeaways.length, c.id).toBeGreaterThan(0);
      for (const st of c.stages) {
        expect(st.options.length, `${c.id}/${st.title}`).toBeGreaterThanOrEqual(3);
        expect(st.options.filter((o) => o.correct).length, `${c.id}/${st.title}`).toBe(1);
        for (const s of st.sources ?? []) expect(SOURCES[s], `${c.id}: ${s}`).toBeDefined();
      }
    }
  });
});

describe('flashcards and glossary', () => {
  it('flashcards have unique ids', () => {
    expect(new Set(FLASHCARDS.map((f) => f.id)).size).toBe(FLASHCARDS.length);
    for (const f of FLASHCARDS) expect(f.front && f.back, f.id).toBeTruthy();
  });
  it('glossary terms are unique by slug', () => {
    const slugs = GLOSSARY.map((g) => slugify(g.term));
    expect(slugs.filter((s, i) => slugs.indexOf(s) !== i)).toEqual([]);
  });
});

describe('content counts', () => {
  it('match the totals shown on the home page', () => {
    expect(COUNTS).toEqual({ questions: QUESTIONS.length, flashcards: FLASHCARDS.length, glossary: GLOSSARY.length, cases: CASES.length });
  });
});
