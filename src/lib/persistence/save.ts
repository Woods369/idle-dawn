import type { SaveDataV2 } from '@/types/save';
import type { GameStoreState } from '@/types/game';
import { SaveDataSchemaV2 } from '@utils/validation';
import { migrateSave, CURRENT_VERSION } from './migrations';

const STORAGE_KEY = 'idle-dawn-save';

export function saveGame(state: GameStoreState): void {
  if (!state.mainHero) return;
  try {
    const saveData: SaveDataV2 = { 
      version: CURRENT_VERSION, 
      timestamp: Date.now(), 
      mainHero: state.mainHero,
      adventurers: state.adventurers,
      activeAdventures: state.activeAdventures,
      globalStash: state.globalStash,
      equipped: state.equipped,
      settlement: state.settlement,
      buildings: state.buildings,
    };
    const validated = SaveDataSchemaV2.parse(saveData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(validated));
  } catch (error) {
    console.error('Failed to save game:', error);
  }
}

export function loadGame(): SaveDataV2 | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    const migrated = migrateSave(parsed) as SaveDataV2;
    return SaveDataSchemaV2.parse(migrated) as unknown as SaveDataV2;
  } catch (error) {
    console.error('Failed to load game:', error);
    return null;
  }
}

export function deleteGame(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasSave(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
