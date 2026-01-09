import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { SaveDataV2 } from '@/types/save';
import { AdventureState } from '@/types/adventure';
import { loadGame } from '@lib/persistence/save';
import { DEFAULT_BUILDINGS } from './buildings';

export interface InitializationSlice {
  isInitialized: boolean;
  initializeFromSave: () => void;
}

export const initializationSlice: StateCreator<GameState, [], [], any> = (set, get) => ({
  isInitialized: false,

  initializeFromSave: () => {
    if (get().isInitialized) {
      console.warn('Game already initialized, skipping...');
      return;
    }

    const saved = loadGame() as SaveDataV2 | null;
    const debug = false;
    
    if (saved && saved.mainHero) {
      if (debug) {
        console.group('Loaded Save');
        console.info(`Main Hero: ${saved.mainHero.name} (Level ${saved.mainHero.lvl})`);
        console.info('Adventurers:', saved.adventurers?.length || 0);
        console.info('Active Adventures:', saved.activeAdventures?.length || 0);
        console.groupEnd();
      }

      
      // Restore active adventures with time recalculation
      const now = Date.now();
      const restoredAdventures = (saved.activeAdventures || []).map(adventure => {
        if (adventure.state === AdventureState.TRAVELING) {
          const elapsed = now - adventure.startTime;
          const remaining = Math.max(0, adventure.duration - elapsed);
          
          return {
            ...adventure,
            timeRemaining: remaining,
            state: remaining === 0 ? AdventureState.COMPLETE : AdventureState.TRAVELING,
          };
        }
        return adventure;
      });
      
      // Restore all state at once
      set({
        mainHero: saved.mainHero,
        adventurers: saved.adventurers || [],
        activeAdventures: restoredAdventures,
        globalStash: saved.globalStash || [],
        equipped: saved.equipped || {},
        settlement: saved.settlement,
        buildings: saved.buildings || DEFAULT_BUILDINGS,
        isInitialized: true,
      });
    } else {
      console.info('💾 No saved game found');
      set({ isInitialized: true });
    }
  },
});
