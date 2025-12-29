import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import type { GameState } from '@types/game';
import { GameView } from '@types/game';
import { DEFAULT_EQUIPPED } from '@types/item';
import { characterSlice } from './slices/character';
import { inventorySlice } from './slices/inventory';
import { adventureSlice } from './slices/adventure';
import { buildingsSlice } from './slices/buildings';
import { initializationSlice } from './slices/initialization';
import { uiSlice } from './slices/ui';
import { saveGame } from '@lib/persistence/save';

export const useGameStore = create<GameState>()(  
  subscribeWithSelector(
    devtools(
      (set, get, store) => ({
        // Initial state
        isInitialized: false,
        character: null,
        inventory: [],
        equipped: DEFAULT_EQUIPPED,
        adventure: null,
        currentView: GameView.WELCOME,
        loading: false,
        errors: [],
        // Slice actions
        ...initializeFromSave(),
        ...initializationSlice(set, get, store),
        ...characterSlice(set, get, store),
        ...inventorySlice(set, get, store),
        ...adventureSlice(set, get, store),
        ...buildingsSlice(set, get, store),
        ...uiSlice(set, get, store),
      }),
      { name: 'idle-dawn-store' }
    )
  )
);

// Auto-save on state changes (debounced)
let saveTimeout: NodeJS.Timeout | null = null;
useGameStore.subscribe(
  (state) => ({ 
    character: state.character, 
    inventory: state.inventory, 
    equipped: state.equipped, 
    buildings: state.buildings, 
    adventure: state.adventure 
  }),
  (state) => {
    // Debounce saves to avoid too frequent writes
    if (saveTimeout) clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      try {
        saveGame(useGameStore.getState());
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    }, 1000);
  },
  { 
    equalityFn: (a, b) => 
      a.character === b.character && 
      a.inventory === b.inventory && 
      a.equipped === b.equipped && 
      a.buildings === b.buildings && 
      a.adventure === b.adventure 
  }
);

// Export store type for TypeScript
export type GameStore = typeof useGameStore;
