import type { StateCreator } from 'zustand';
import type { GameState } from '@types/game';
import type { Zone } from '@types/zone';
import type { Item } from '@types/inventory';
import { Adventure, AdventureState } from '@types/adventure';
import { calculateRewardScaling } from '@lib/adventure/rewards';
import { rollForItemDrops } from '@lib/inventory/generation';
import { ADVENTURE_STAMINA_COST, EXP_TABLE, MAX_LEVEL, STARTING_STATS, STAT_GROWTH_PER_LEVEL } from '@constants/index';

export const adventureSlice: StateCreator<GameState> = (set, get) => ({
  startAdventure: (zone: Zone): boolean => {
    const { character, adventure, spendStamina } = get() as GameState & {
      spendStamina: (amount: number) => boolean;
    };

    if (!character) return false;
    if (adventure) return false; // Already on an adventure

    // Deduct stamina when starting
    if (!spendStamina(ADVENTURE_STAMINA_COST)) {
      return false; // Not enough stamina
    }

    // Calculate reward scaling based on level
    const scaling = calculateRewardScaling(character.lvl, zone.level);
    if (scaling === 0) return false; // Zone too low

    const now = Date.now();
    const rewardItems = rollForItemDrops(zone.level, zone.isBoss);
    
    const newAdventure: Adventure = {
      zone,
      state: AdventureState.IN_PROGRESS,
      startTime: now,
      duration: zone.baseDuration,
      timeRemaining: zone.baseDuration,
      rewardGold: Math.floor(zone.baseGold * scaling),
      rewardExp: Math.floor(zone.baseExp * scaling),
      rewardItems,
      rewardScaling: scaling,
    };

    set({ adventure: newAdventure });
    return true;
  },

  updateAdventureTimer: (timeRemaining: number) => {
    const { adventure } = get();
    if (!adventure) return;

    // Auto-complete when timer hits 0
    if (timeRemaining <= 0 && adventure.state === AdventureState.IN_PROGRESS) {
      set({
        adventure: {
          ...adventure,
          state: AdventureState.COMPLETE,
          timeRemaining: 0,
        },
      });
      return;
    }

    set({
      adventure: {
        ...adventure,
        timeRemaining,
      },
    });
  },

  collectLoot: () => {
    const state = get() as GameState & {
      inventory: Item[];
    };
    const { adventure, character, inventory } = state;

    if (!adventure || adventure.state !== AdventureState.COMPLETE || !character) return;

    // Calculate new gold
    const newGold = character.gold + adventure.rewardGold;
    
    // Calculate new exp and handle level-ups (inlined logic)
    let exp = character.exp + adventure.rewardExp;
    let level = character.lvl;
    let levelUps = 0;
    
    // Inline calculateLevelUp logic
    const maxIterations = MAX_LEVEL - character.lvl;
    let iterations = 0;
    while (level < MAX_LEVEL && iterations < maxIterations) {
      const expNeeded = EXP_TABLE[level] || 100;
      if (exp < expNeeded) break;
      exp -= expNeeded;
      level++;
      levelUps++;
      iterations++;
    }
    
    // Calculate new stats if leveled up (inlined logic)
    const newStats = levelUps > 0 
      ? {
          hp: STARTING_STATS.hp + (level - 1) * STAT_GROWTH_PER_LEVEL.hp,
          atk: STARTING_STATS.atk + (level - 1) * STAT_GROWTH_PER_LEVEL.atk,
          haste: STARTING_STATS.haste + (level - 1) * STAT_GROWTH_PER_LEVEL.haste,
          crit: STARTING_STATS.crit + (level - 1) * STAT_GROWTH_PER_LEVEL.crit,
        }
      : character.stats;
    
    const newExpToNext = levelUps > 0 ? (EXP_TABLE[level] || 100) : character.expToNextLevel;
    
    // Add items to inventory
    const newInventory = [...inventory, ...adventure.rewardItems];

    // Batch ALL updates into a single set() call
    set({
      adventure: null,
      character: {
        ...character,
        gold: newGold,
        exp,
        lvl: level,
        stats: newStats,
        expToNextLevel: newExpToNext,
      },
      inventory: newInventory,
    });
  },
  
  // Unused in new system but keeping for compatibility
  progressEncounter: () => {},
});
