import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import type { GameState } from '@/types/game';
import { GameView } from '@/types/game';
import { DEFAULT_SETTLEMENT } from '@/constants/settlement';
import { DEFAULT_BUILDINGS } from './slices/buildings';
import { characterSlice } from './slices/character';
import { inventorySlice } from './slices/inventory';
import { adventureSlice } from './slices/adventure';
import { buildingsSlice } from './slices/buildings';
import { settlementSlice } from './slices/settlement';
import { initializationSlice } from './slices/initialization';
import { uiSlice } from './slices/ui';
import { saveGame } from '@lib/persistence/save';

export const useGameStore = create<GameState>()(  
  subscribeWithSelector(
    devtools(
      (set, get, store) => ({
        // Initial state
        mainHero: null,
        adventurers: [],
        activeAdventures: [],
        globalStash: [],
        equipped: {},
        settlement: DEFAULT_SETTLEMENT,
        buildings: DEFAULT_BUILDINGS,
        currentView: GameView.WELCOME,
        loading: false,
        errors: [],
        showCharacterSelect: false,
        showLootModal: null,
        
        // Slice actions
        ...initializationSlice(set, get, store),
        ...characterSlice(set, get, store),
        ...inventorySlice(set, get, store),
        ...adventureSlice(set, get, store),
        ...buildingsSlice(set, get, store),
        ...uiSlice(set, get, store),
        ...settlementSlice(set,get,store),
      }),
      { name: 'idle-dawn-store' }
    )
  )
);

// Auto-save on state changes (debounced)
let saveTimeout: NodeJS.Timeout | null = null;
useGameStore.subscribe(
  (state) => ({ 
    mainHero: state.mainHero,
    adventurers: state.adventurers,
    activeAdventures: state.activeAdventures,
    globalStash: state.globalStash,
    equipped: state.equipped,
    settlement: state.settlement,
    buildings: state.buildings,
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
      a.mainHero === b.mainHero &&
      a.adventurers === b.adventurers &&
      a.activeAdventures === b.activeAdventures &&
      a.globalStash === b.globalStash &&
      a.equipped === b.equipped &&
      a.settlement === b.settlement &&
      a.buildings === b.buildings
  }
);


export type GameStore = typeof useGameStore;