import type { Character } from './character';
import type { Item, Equipment } from './item';
import type { Adventure } from './adventure';
import type { Zone } from './zone';
import type { CharacterClass } from './character';
import type { EquipmentSlot } from './item';
import type { BuildingState } from './building';

export enum GameView {
  WELCOME = 'welcome',
  CHARACTER_CREATION = 'character-creation',
  VILLAGE = 'village',
  ADVENTURE = 'adventure',
  CHARACTER = 'character',
}

// Separate the state properties from actions
export interface GameStoreState {
  character: Character | null;
  inventory: Item[];
  equipped: Equipment;
  buildings: BuildingState;
  adventure: Adventure | null;
  currentView: GameView;
  loading: boolean;
  errors: string[];
  isInitialized: boolean;
}

// Actions interface
export interface GameStoreActions {
  createCharacter: (name: string, characterClass: CharacterClass) => void;
  updateCharacter: (updates: Partial<Character>) => void;
  addExp: (amount: number) => void;
  addGold: (amount: number) => void;
  removeGold: (amount: number) => boolean;
  updateStamina: () => void;
  spendStamina: (amount: number) => boolean;
  addItem: (item: Item) => void;
  removeItem: (itemId: string) => void;
  equipItem: (item: Item) => boolean;
  unequipItem: (slot: EquipmentSlot) => void;
  sellItem: (itemId: string) => void;
  startBuildingUpgrade: (buildingId: keyof BuildingState) => boolean;
  checkBuildingUpgrades: () => void;
  collectResources: () => void;
  startAdventure: (zone: Zone) => boolean;
  progressEncounter: () => void;
  collectLoot: () => void;
  updateAdventureTimer: (timeRemaining: number) => void;
  setView: (view: GameView) => void;
  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

// Combined type for the full store
export type GameState = GameStoreState & GameStoreActions;
