import type { UUID } from './base';
import type { Item } from './item';
import type { Zone } from './zone';

export enum AdventureState {
  IDLE = 'idle',
  TRAVELING = 'traveling',
  COMPLETE = 'complete',
  FAILED = 'failed',
}

export enum EncounterType {
  REGULAR = 'regular',
  BOSS = 'boss',
}

export interface Encounter {
  id: UUID;
  type: EncounterType;
  enemyId: string;
  health: number;
}

export interface Loot {
  gold: number;
  exp: number;
  items: Item[];
}

export interface AdventureLoot extends Loot {}

export interface Adventure {
  id: UUID;
  characterId: UUID;
  zone: Zone;
  state: AdventureState;
  startTime: number;
  duration: number;
  timeRemaining: number;
  encounters: Encounter[];
  currentEncounter: number;
  loot: Loot | null;
}