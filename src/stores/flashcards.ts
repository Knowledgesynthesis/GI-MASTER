import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DAY } from '@/lib/utils';

export type Grade = 'again' | 'good' | 'easy';

export interface CardState {
  box: number; // 1..5 (Leitner)
  due: number; // epoch ms
  reviews: number;
  lapses: number;
}

/** Review intervals in days for boxes 1..5 (expanding spacing). */
export const INTERVALS = [1, 3, 7, 16, 35] as const;

export function schedule(prev: CardState | undefined, grade: Grade, now: number): CardState {
  const box = prev?.box ?? 0;
  if (grade === 'again') {
    return { box: 1, due: now + 10 * 60 * 1000, reviews: (prev?.reviews ?? 0) + 1, lapses: (prev?.lapses ?? 0) + 1 };
  }
  const next = Math.min(5, Math.max(1, box + (grade === 'easy' ? 2 : 1)));
  return { box: next, due: now + INTERVALS[next - 1] * DAY, reviews: (prev?.reviews ?? 0) + 1, lapses: prev?.lapses ?? 0 };
}

interface FlashState {
  cards: Record<string, CardState>;
  grade: (id: string, grade: Grade) => void;
  importCards: (data: unknown) => boolean;
  reset: () => void;
}

const isCardState = (v: unknown): v is CardState =>
  !!v && typeof v === 'object' && ['box', 'due', 'reviews', 'lapses'].every((k) => typeof (v as Record<string, unknown>)[k] === 'number');

export const useFlashcards = create<FlashState>()(
  persist(
    (set) => ({
      cards: {},
      grade: (id, grade) => set((s) => ({ cards: { ...s.cards, [id]: schedule(s.cards[id], grade, Date.now()) } })),
      importCards: (data) => {
        if (!data || typeof data !== 'object') return false;
        const cards = Object.fromEntries(Object.entries(data).filter(([, v]) => isCardState(v))) as Record<string, CardState>;
        set({ cards });
        return true;
      },
      reset: () => set({ cards: {} }),
    }),
    { name: 'gi-master-flashcards', version: 1 },
  ),
);
