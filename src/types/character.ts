import type { Stats, Resources, UUID } from './base';
import type { Item } from './item';

export enum CharacterClass {
  ADVENTURER = 'Adventurer',
  MERCHANT = 'Merchant'
}

export type CharacterStatus = 'available' | 'adventuring' | 'dead';

export interface Character {
  class: CharacterClass;
  createdAt: number;
  currentStamina: number;
  exp: number;
  expToNextLevel: number;
  gold: number;
  id: UUID;
  inventory: Item[];
  isHero: boolean;
  lastStaminaRegenTime: number;
  lvl: number;
  maxGold: number;
  maxInventory: number;
  maxStamina: number;
  name: string;
  staminaRegenModifier: number;
  status: CharacterStatus;
  stats: Stats;
}