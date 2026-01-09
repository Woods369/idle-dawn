import type { GameStoreState } from '@/types/game';
import type { Zone } from '@/types/zone';
import { calculateTotalStats } from '@lib/character/stats';
import { getAvailableZones } from '@lib/adventure/zones';
import { canAffordAdventure } from '@lib/character/stamina';
import { EquipmentSlot } from '@/types/item';

// Selectors only read state, never call actions
export const selectTotalStats = (state: GameStoreState) => {
  if (!state.mainHero) return null;
  const equipped = state.equipped[state.mainHero.id] || {};
  return calculateTotalStats(state.mainHero.stats, equipped);
};

export const selectAvailableZones = (state: GameStoreState): Zone[] => {
  if (!state.mainHero) return [];
  return getAvailableZones(state.mainHero.lvl);
};

export const selectCanAdventure = (state: GameStoreState): boolean => {
  if (!state.mainHero) return false;
  return canAffordAdventure(state.mainHero.currentStamina);
};

export const selectInventoryBySlot = (state: GameStoreState) => {
  const bySlot: Partial<Record<EquipmentSlot, typeof state.globalStash>> = {};
  state.globalStash?.forEach((item) => {
    if (!bySlot[item.slot]) bySlot[item.slot] = [];
    bySlot[item.slot]!.push(item);
  });
  return bySlot;
};

export const selectHasCharacter = (state: GameStoreState): boolean => {
  return state.mainHero !== null;
};

// Note: selectAdventureProgress references old multi-encounter system
// Keeping for backwards compatibility but will always return null with new single-encounter system
export const selectAdventureProgress = (state: GameStoreState) => {
  return null; // Single encounter system doesn't track multiple encounters
};
