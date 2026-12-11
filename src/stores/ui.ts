import { create } from 'zustand';

interface UiState {
  paletteOpen: boolean;
  menuOpen: boolean;
  setPalette: (open: boolean) => void;
  setMenu: (open: boolean) => void;
}

export const useUi = create<UiState>()((set) => ({
  paletteOpen: false,
  menuOpen: false,
  setPalette: (paletteOpen) => set({ paletteOpen, menuOpen: false }),
  setMenu: (menuOpen) => set({ menuOpen }),
}));
