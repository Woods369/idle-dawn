import type { GameStoreState } from '@/types/game';
import type { Zone } from '@/types/zone';
import { calculateTotalStats } from '@lib/character/stats';
import { getAvailableZones } from '@lib/adventure/zones';
import { canAffordAdventure } from '@lib/character/stamina';
import { EquipmentSlot } from '@/types/item';

// Selectors only read state, never call actions
export const selectTotalStats = (state: GameStoreState) => {
  if (!state.character) return null;
  return calculateTotalStats(state.character.stats, state.equipped);
};

export const selectAvailableZones = (state: GameStoreState): Zone[] => {
  if (!state.character) return [];
  return getAvailableZones(state.character.lvl);
};

export const selectCanAdventure = (state: GameStoreState): boolean => {
  if (!state.character) return false;
  return canAffordAdventure(state.character.currentStamina);
};

export const selectInventoryBySlot = (state: GameStoreState) => {
  const bySlot: Partial<Record<EquipmentSlot, typeof state.inventory>> = {};
  state.inventory.forEach((item) => {
    if (!bySlot[item.slot]) bySlot[item.slot] = [];
    bySlot[item.slot]!.push(item);
  });
  return bySlot;
};

export const selectHasCharacter = (state: GameStoreState): boolean => {
  return state.character !== null;
};

// Note: selectAdventureProgress references old multi-encounter system
// Keeping for backwards compatibility but will always return null with new single-encounter system
export const selectAdventureProgress = (state: GameStoreState) => {
  return null; // Single encounter system doesn't track multiple encounters
};
