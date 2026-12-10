import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QuizRecord {
  attempts: number;
  correct: number;
  /** result of the most recent attempt */
  last: boolean;
  at: number;
}

export interface CaseRecord {
  best: number;
  total: number;
  at: number;
}

interface ProgressState {
  /** moduleId -> ids of sections marked as read */
  read: Record<string, string[]>;
  quiz: Record<string, QuizRecord>;
  cases: Record<string, CaseRecord>;
  /** yyyy-mm-dd strings of days with learning activity (most recent last, capped) */
  days: string[];
  lastVisited?: { module: string; section?: string };
  setRead: (moduleId: string, sectionId: string, read: boolean) => void;
  visit: (module: string, section?: string) => void;
  recordAnswer: (questionId: string, correct: boolean) => void;
  recordCase: (caseId: string, score: number, total: number) => void;
  importState: (data: unknown) => boolean;
  reset: () => void;
}

export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const touch = (days: string[]) => {
  const t = today();
  return days[days.length - 1] === t ? days : [...days, t].slice(-400);
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      read: {},
      quiz: {},
      cases: {},
      days: [],
      setRead: (moduleId, sectionId, isRead) =>
        set((s) => {
          const cur = new Set(s.read[moduleId] ?? []);
          if (isRead) cur.add(sectionId);
          else cur.delete(sectionId);
          return { read: { ...s.read, [moduleId]: [...cur] }, days: isRead ? touch(s.days) : s.days };
        }),
      visit: (module, section) => set({ lastVisited: { module, section } }),
      recordAnswer: (id, correct) =>
        set((s) => {
          const prev = s.quiz[id];
          return {
            quiz: {
              ...s.quiz,
              [id]: {
                attempts: (prev?.attempts ?? 0) + 1,
                correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
                last: correct,
                at: Date.now(),
              },
            },
            days: touch(s.days),
          };
        }),
      recordCase: (id, score, total) =>
        set((s) => {
          const prev = s.cases[id];
          return {
            cases: { ...s.cases, [id]: { best: Math.max(prev?.best ?? 0, score), total, at: Date.now() } },
            days: touch(s.days),
          };
        }),
      importState: (data) => {
        if (!data || typeof data !== 'object') return false;
        const d = data as Partial<ProgressState>;
        if (typeof d.read !== 'object' || typeof d.quiz !== 'object') return false;
        set({ read: d.read ?? {}, quiz: d.quiz ?? {}, cases: d.cases ?? {}, days: Array.isArray(d.days) ? d.days : [] });
        return true;
      },
      reset: () => set({ read: {}, quiz: {}, cases: {}, days: [], lastVisited: undefined }),
    }),
    {
      name: 'gi-master-progress',
      version: 1,
      partialize: (s) => ({ read: s.read, quiz: s.quiz, cases: s.cases, days: s.days, lastVisited: s.lastVisited }),
    },
  ),
);

/** Consecutive days of activity ending today or yesterday. */
export function streak(days: string[], now = new Date()) {
  if (!days.length) return 0;
  const set = new Set(days);
  const d = new Date(now);
  if (!set.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(today(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
