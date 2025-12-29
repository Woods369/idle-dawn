import type { Character } from './character';
import type { Item, Equipment } from './item';
import type { BuildingState } from './building';
import type { Adventure } from './adventure';

export type SaveVersion = 'v1';

export interface SaveData {
  version: SaveVersion;
  timestamp: number;
  character: Character;
  inventory: Item[];
  equipped: Equipment;
  buildings: BuildingState;
  adventure: Adventure | null;
}
