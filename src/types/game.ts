import type { Character, CharacterClass } from './character';
import type { Item, Equipment } from './item';
import type { Adventure, Loot } from './adventure';
import type { Zone } from './zone';
import type { BuildingState } from './building';
import type { Settlement } from './settlement';
import type { UUID } from './base';
import type { EquipmentSlot } from './item';

export enum GameView {
  WELCOME = 'welcome',
  CHARACTER_CREATION = 'character-creation',
  VILLAGE = 'village',
  ADVENTURE = 'adventure',
  CHARACTER = 'character',
}

// Separate the state properties from actions
export interface GameStoreState {
  // System state
  isInitialized: boolean;
  
  // Character data - NEW STRUCTURE
  mainHero: Character | null;
  adventurers: Character[];
  
  // Adventure data - NEW STRUCTURE
  activeAdventures: Adventure[];
  
  // Inventory - NEW STRUCTURE
  globalStash: Item[];
  equipped: Record<UUID, Equipment>;
  
  // Settlement - NEW
  settlement: Settlement;
  buildings: BuildingState;
  
  // UI state
  showCharacterSelect: boolean;
  showLootModal: { adventureId: UUID; loot: Loot } | null;
  currentView: GameView;
  loading: boolean;
  errors: string[];
  
  // KEEP OLD for backward compatibility during migration
  character?: Character | null;  // deprecated
  inventory?: Item[];             // deprecated
}

// Actions interface
export interface GameStoreActions {
  // Initialization
  initializeFromSave: () => void;

  // Character actions
  createCharacter: (name: string, characterClass: CharacterClass) => void;
  hireAdventurer: (name: string, characterClass: CharacterClass) => boolean;
  updateCharacter: (characterId: UUID, updates: Partial<Character>) => void;
  addExp: (characterId: UUID, amount: number) => void;
  addGold: (characterId: UUID, amount: number) => void;
  removeGold: (characterId: UUID, amount: number) => boolean;
  updateAllStamina: () => void;
  spendStamina: (characterId: UUID, amount: number) => boolean;
  depositGoldToTreasury: (characterId: UUID) => void;
  transferToGlobalStash: (characterId: UUID, itemIds: string[]) => void;
  
  // Settlement actions
  upgradeSettlement: () => boolean;
  addToTreasury: (amount: number) => void;
  removeFromTreasury: (amount: number) => boolean;
  
  // Adventure actions
  startAdventure: (zone: Zone, characterId: UUID) => boolean;
  progressEncounter: (adventureId: UUID) => void;
  collectLoot: (adventureId: UUID, selectedItemIds: string[]) => void;
  updateAdventureTimer: (adventureId: UUID, timeRemaining: number) => void;
  cancelAdventure: (adventureId: UUID) => void;
  
  // Inventory actions
  addItem: (item: Item) => void;
  removeItem: (itemId: string) => void;
  equipItem: (characterId: UUID, item: Item) => boolean;
  unequipItem: (characterId: UUID, slot: EquipmentSlot) => void;
  sellItem: (itemId: string, isGlobalStash: boolean) => void;
  
  // Building actions (unchanged)
  startBuildingUpgrade: (buildingId: keyof BuildingState) => boolean;
  checkBuildingUpgrades: () => void;
  collectResources: () => void;
  
  // UI actions
  setView: (view: GameView) => void;
  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
  setShowCharacterSelect: (show: boolean) => void;
  setShowLootModal: (data: { adventureId: UUID; loot: Loot } | null) => void;
  
  // DEPRECATED - keep for backward compatibility
  updateStamina?: () => void;  // old method name
}

// Combined type for the full store
export type GameState = GameStoreState & GameStoreActions;