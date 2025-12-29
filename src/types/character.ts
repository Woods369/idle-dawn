import type { Stats, Resources } from './base';

export enum CharacterClass {
  ADVENTURER = 'Adventurer',
}

export interface Character {
  name: string;
  class: CharacterClass;
  lvl: number;
  stats: Stats;
  gold: number;
  exp: number;
  expToNextLevel: number;
  currentStamina: number;
  maxStamina: number;
  lastStaminaRegenTime: number;
  staminaRegenModifier: number;
  resources: Resources;
  createdAt: number;
}
