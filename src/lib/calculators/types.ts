export type Tone = 'low' | 'moderate' | 'high' | 'critical' | 'neutral';

export interface Breakdown {
  label: string;
  points: number;
}

export interface ScoreResult {
  score: number;
  max: number;
  tone: Tone;
  label: string;
  detail: string;
  breakdown: Breakdown[];
}

/** Build a breakdown entry only when it contributes points (keeps UI tidy). */
export const pts = (label: string, points: number): Breakdown[] => (points ? [{ label, points }] : []);

export const sum = (b: Breakdown[]) => b.reduce((acc, x) => acc + x.points, 0);
