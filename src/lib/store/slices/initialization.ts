import type { StateCreator } from 'zustand';
import type { GameState } from '@types/game';
import { AdventureState } from '@/types/adventure';
import { loadGame } from '@lib/persistence/save';
import { DEFAULT_BUILDINGS } from './buildings';

export interface InitializationSlice {
  isInitialized: boolean;
  initializeFromSave: () => void;
}

export const initializationSlice: StateCreator<GameState, [], [], InitializationSlice> = (set, get) => ({
  isInitialized: false,

  initializeFromSave: () => {
    // Prevent double initialization
    if (get().isInitialized) {
      console.warn('Game already initialized, skipping...');
      return;
    }

    console.log('🎮 Initializing game from save...');
    const saved = loadGame();
    
    if (saved?.character) {
      // Debugging Saved Character
      console.group('📦 Loaded Save');
      console.info(`Character: ${saved.character.name} (Level ${saved.character.lvl})`);
      console.info('Character:', saved.character);
      console.groupEnd();
      
      // Restore adventure with migrations
      let restoredAdventure = saved.adventure;
      
      if (restoredAdventure) {
        // Migration: ensure rewardItems exists on all saved adventures
        if (!restoredAdventure.rewardItems) {
          restoredAdventure = { ...restoredAdventure, rewardItems: [] };
        }

        // Recalculate time for IN_PROGRESS adventures
        if (restoredAdventure.state === AdventureState.IN_PROGRESS) {
          console.group('⚔️ Restoring Adventure');
          console.info('Zone:', restoredAdventure.zone.name);
          console.groupEnd();

          const now = Date.now();
          const elapsed = now - restoredAdventure.startTime;
          const remaining = Math.max(0, restoredAdventure.duration - elapsed);
          
          restoredAdventure = {
            ...restoredAdventure,
            timeRemaining: remaining,
            state: remaining === 0 ? AdventureState.COMPLETE : AdventureState.IN_PROGRESS,
          };
        }
      }
      
      // Restore all state at once
      set({
        character: saved.character,
        inventory: saved.inventory || [],
        equipped: saved.equipped,
        buildings: saved.buildings || DEFAULT_BUILDINGS,
        adventure: restoredAdventure,
        isInitialized: true,
      });

      console.log('✅ Game initialized successfully');
    } else {
      console.info('💾 No saved game found');
      set({ isInitialized: true });
    }
  },
});
