import { useSyncExternalStore } from 'react';

/**
 * A shared, coarse clock (updates every 30 s). Keeps render functions pure:
 * components read time from a store instead of calling Date.now() while rendering.
 */
let now = Date.now();
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) {
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 30_000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/** Force the shared clock forward (e.g. right after grading a flashcard). */
export function tickNow() {
  now = Date.now();
  listeners.forEach((l) => l());
}

export function useNow() {
  return useSyncExternalStore(subscribe, () => now, () => now);
}
