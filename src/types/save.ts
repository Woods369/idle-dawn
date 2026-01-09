import type { Character } from './character';
import type { Item, Equipment } from './item';
import type { BuildingState } from './building';
import type { Settlement } from './settlement';
import type { Adventure } from './adventure';
import type { UUID } from './base';

export type SaveVersion = 'v1' | 'v2';

// Old v1 format (keep for migration)
export interface SaveDataV1 {
  version: 'v1';
  timestamp: number;
  character: any;
  inventory: Item[];
  equipped: Equipment;
  buildings: BuildingState;
}

// New v2 format
export interface SaveDataV2 {
  version: 'v2';
  timestamp: number;
  mainHero: Character;
  adventurers: Character[];
  activeAdventures: Adventure[];
  globalStash: Item[];
  equipped: Record<UUID, Equipment>;
  settlement: Settlement;
  buildings: BuildingState;
}

export type SaveData = SaveDataV1 | SaveDataV2;