import type { SaveData } from '@/types/save';
import type { GameStoreState } from '@/types/game';
import { SaveDataSchema } from '@utils/validation';
import { migrateSave, CURRENT_VERSION } from './migrations';

const STORAGE_KEY = 'idle-dawn-save';

// Save only serializable state (not actions)
export function saveGame(state: GameStoreState): void {
  if (!state.character) return;
  try {
    const saveData: SaveData = { 
      version: CURRENT_VERSION, 
      timestamp: Date.now(), 
      character: state.character, 
      inventory: state.inventory, 
      equipped: state.equipped, 
      buildings: state.buildings, 
      adventure: state.adventure 
    };
    const validated = SaveDataSchema.parse(saveData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(validated));
  } catch (error) {
    console.error('Failed to save game:', error);
  }
}

export function loadGame(): SaveData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    const migrated = migrateSave(parsed);
    return SaveDataSchema.parse(migrated);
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
