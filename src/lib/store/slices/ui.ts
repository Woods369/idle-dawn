import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import { GameView } from '@/types/game';

type UISlice = Pick<GameState, 'setView' | 'setLoading' | 'addError' | 'clearErrors'>;

export const uiSlice: StateCreator<GameState, [], [], UISlice> = (set, get) => ({
  setView: (view: GameView) => set({ currentView: view }),
  setLoading: (loading: boolean) => set({ loading }),
  addError: (error: string) => {
    const { errors } = get();
    set({ errors: [...errors, error] });
  },
  clearErrors: () => set({ errors: [] }),
});
