# GI Master

Learn to manage GI emergencies and chronic GI disease by doing: calculators you can trust, decisions in branching cases, retrieval practice and spaced recall. Every clinical claim links to its source.

**Live:** https://gi-master.vercel.app

## What's inside

| Module | Covers |
| --- | --- |
| 1 · Upper GI bleeding | Upper vs lower source, Glasgow–Blatchford/AIMS65/Rockall, restrictive transfusion, endoscopy timing, Forrest-guided therapy, variceal bundle and pre-emptive TIPS, antithrombotics |
| 2 · Lower GI bleeding | Oakland score, shock index, CTA-first for unstable bleeds, embolization, colonoscopy timing, aspirin and anticoagulants |
| 3 · Peptic ulcer & H. pylori | Testing without false negatives, ACG 2024 regimens, test of cure, salvage, NSAID strategy, refractory ulcers |
| 4 · Gallstones & biliary | Tokyo 2018 cholecystitis and cholangitis grading, drainage timing, ASGE 2019 CBD-stone risk, gallstone pancreatitis |
| 5 · Acute pancreatitis | Diagnosis, Atlanta/BISAP severity, moderate fluids (WATERFALL), early feeding, collections, step-up for infected necrosis |
| 6 · Liver failure & cirrhosis | Liver test patterns, acute liver failure, acetaminophen nomogram, MELD 3.0, Baveno VII, ascites/SBP, HRS-AKI (ADQI–ICA 2024), encephalopathy, alcohol-associated hepatitis, ACLF |
| 7 · Inflammatory bowel disease | UC vs Crohn's, calprotectin, treat-to-target (STRIDE-II), positioning advanced therapy, acute severe UC, extraintestinal disease |

- **38 interactive tools** — calculators, pathways and explorers, each embedded where it is taught and also available standalone. Lab inputs accept US or SI units.
- **103 quiz questions** in tutor or exam mode, filterable by module, unseen or missed.
- **11 branching cases** with feedback on every option and a teaching point per decision.
- **127 flashcards** with spaced repetition (Leitner boxes: 1, 3, 7, 16 and 35 days).
- **145-term glossary**, a reference list of 93 guidelines, trials and studies, and search across everything (`Ctrl/⌘ K` or `/`).
- Works offline (PWA), light and dark themes, keyboard-friendly, WCAG 2.1 AA contrast. Progress stays in the browser and can be exported or imported from Settings.

## How the evidence is kept honest

- Content cites sources inline as `[@id]`; each id resolves to an entry in `src/content/sources.ts` with a DOI or PMID.
- `src/content/integrity.test.ts` fails the build if a citation points nowhere, a source is never cited, a tool or trial is not taught in a module, a question or case is malformed, or the totals on the home page drift.
- `npm run verify:sources` checks every DOI against Crossref and compares titles and years.
- Calculators live in `src/lib/calculators` as pure functions, unit-tested against published worked examples.
- Evidence last reviewed December 2026 (guidelines from 2023–2026, including ESGE 2026, ACG 2023–2025, AGA 2024, Baveno VII and ADQI–ICA 2024).

## Development

Requires Node.js 22.12 or later.

```bash
npm install
npm run dev        # start the dev server
npm run check      # lint + typecheck + tests
npm run build      # production build to dist/
npm run preview    # serve the production build
npm run verify:sources   # check DOIs against Crossref (needs network)
```

Stack: React 19, React Router 7, TypeScript, Tailwind CSS 4, Zustand, Vite, vite-plugin-pwa, Vitest. Deployed on Vercel; `vercel.json` rewrites all routes to the SPA.

```
src/
  content/       modules, questions, cases, flashcards, glossary, sources, trials, tools
  lib/           calculators (pure, tested), units, search, utilities
  components/    UI kit, content renderer, widgets (tools), diagrams, layout
  pages/         routes
  stores/        progress, flashcards and settings (persisted locally)
```

### Adding content

1. Add any new source to `src/content/sources.ts` (with DOI or PMID).
2. Cite it inline with `[@id]` or `[@id1,id2]`; use `**bold**` for emphasis.
3. Run `npm run check` — the integrity tests will flag anything missing.

For learning — confirm decisions against current guidelines and local protocols.
