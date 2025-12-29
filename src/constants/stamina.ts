import { CharacterClass } from "@/types/character";

// src/constants/stamina.ts
export const DEFAULT_MAX_STAMINA = 100;
export const ADVENTURE_STAMINA_COST = 100;
export const BASE_STAMINA_REGEN_RATE = 1; // per second
export const STAMINA_REGEN_INTERVAL = 1000; // ms

// Character class regen modifiers
export const STAMINA_REGEN_MODIFIERS = {
  [CharacterClass.ADVENTURER]: 1.0, // normal
} as const;

// Zone regen modifiers (future)
export const ZONE_STAMINA_MODIFIERS = {
  'forest': 1.0,
  'cave': 0.5,    // 50% slower in caves
  'temple': 1.2,  // 20% faster in temples
} as const;
