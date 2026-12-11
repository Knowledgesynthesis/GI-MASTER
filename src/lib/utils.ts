import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Round to `dp` decimal places without floating-point noise (e.g. 1.005 -> 1.01). */
export function round(n: number, dp = 0) {
  const f = 10 ** dp;
  return Math.round((n + Number.EPSILON) * f) / f;
}

/** True for finite numbers (rejects NaN, Infinity and non-numbers). */
export const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Parse a user-typed number; returns undefined for blank or invalid input. Accepts comma decimals. */
export function parseNum(raw: string): number | undefined {
  const t = raw.trim().replace(',', '.');
  if (t === '' || t === '-' || t === '.') return undefined;
  const n = Number(t);
  return Number.isFinite(n) ? n : undefined;
}

export const pct = (n: number, dp = 0) => `${round(n * 100, dp)}%`;

/** Bayes: convert a pre-test probability and a product of likelihood ratios to a post-test probability. */
export function postTestProbability(pretest: number, lr: number) {
  const p = clamp(pretest, 0.0001, 0.9999);
  const odds = (p / (1 - p)) * lr;
  return odds / (1 + odds);
}

export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Deterministic PRNG (mulberry32) so shuffles can be reproducible in tests. */
export function seededRandom(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const DAY = 24 * 60 * 60 * 1000;

/** FNV-1a 32-bit hash — stable seeds for per-item shuffles. */
export function hashString(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Indices 0..n-1 in a reproducible shuffled order for a given seed. */
export const shuffledOrder = (n: number, seed: number) => shuffle([...Array(n).keys()], seededRandom(seed));
