import { 
  DEFAULT_MAX_STAMINA, 
  BASE_STAMINA_REGEN_RATE,
  STAMINA_REGEN_INTERVAL,
  ADVENTURE_STAMINA_COST,
} from '@constants/index';
import type { Character } from '@/types/character';

export interface StaminaCalculation {
  stamina: number;
  lastRegenTime: number;
  gained: number;
}

export function calculateStaminaRegen(
  lastRegenTime: number,
  maxStamina: number,
  currentStamina: number,
  regenModifier: number = 1.0
): StaminaCalculation {
  const now = Date.now();
  const timePassed = now - lastRegenTime;
  
  // Cap time passed to prevent overflow (e.g., if offline for months)
  const maxTimePassed = 7 * 24 * 60 * 60 * 1000; // 7 days max
  const safeTimePassed = Math.min(timePassed, maxTimePassed);
  
  // Calculate base regen
  const intervals = Math.floor(safeTimePassed / STAMINA_REGEN_INTERVAL);
  const baseRegen = intervals * BASE_STAMINA_REGEN_RATE;
  
  // Apply modifier
  const modifiedRegen = Math.floor(baseRegen * regenModifier);
  const newStamina = Math.min(currentStamina + modifiedRegen, maxStamina);
  
  return {
    stamina: newStamina,
    lastRegenTime: now - (safeTimePassed % STAMINA_REGEN_INTERVAL), // Keep leftover time
    gained: newStamina - currentStamina
  };
}

export function getCurrentStamina(character: Character): StaminaCalculation {
  const { lastStaminaRegenTime, currentStamina, maxStamina, staminaRegenModifier } = character;
  
  // Fallback for old saves without modifier
  const regenModifier = staminaRegenModifier ?? 1.0;
  
  return calculateStaminaRegen(
    lastStaminaRegenTime,
    maxStamina,
    currentStamina,
    regenModifier
  );
}

export function canAffordAdventure(currentStamina: number, cost: number = ADVENTURE_STAMINA_COST): boolean {
  return currentStamina >= cost;
}

export function spendStamina(
  character: Character, 
  amount: number
): { success: boolean; remainingStamina?: number } {
  if (character.currentStamina < amount) {
    return { success: false };
  }
  
  const newStamina = character.currentStamina - amount;
  return {
    success: true,
    remainingStamina: newStamina
  };
}
