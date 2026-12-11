import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UnitSystem } from '@/lib/units';

export type ThemePref = 'system' | 'light' | 'dark';

interface SettingsState {
  theme: ThemePref;
  units: UnitSystem;
  setTheme: (theme: ThemePref) => void;
  setUnits: (units: UnitSystem) => void;
}

/** Persisted under the same key the pre-paint script in index.html reads. */
export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      units: 'US',
      setTheme: (theme) => set({ theme }),
      setUnits: (units) => set({ units }),
    }),
    { name: 'gi-master-settings', version: 2, migrate: () => ({ theme: 'system', units: 'US' }) },
  ),
);
