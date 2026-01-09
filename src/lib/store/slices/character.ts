import type { StateCreator } from 'zustand';
import type { GameState } from '../../../types/game';
import type { Character } from '../../../types/character';
import { CharacterClass } from '../../../types/character';
import { GameView } from '../../../types/game';
import { createUUID } from '../../../types/base';
import { STARTING_STATS, DEFAULT_MAX_STAMINA } from '../../../constants/index';
import { CHARACTER_MAX_GOLD, MAX_CHARACTER_INVENTORY, HIRING_COST } from '../../../constants/character';
import { calculateStatsForLevel } from '../../character/stats';
import { calculateLevelUp, getExpForLevel } from '../../character/experience';
import { getCurrentStamina } from '../../character/stamina';

export const characterSlice: StateCreator<GameState, [], [], any> = (set, get) => ({
  createCharacter: (name: string, characterClass: CharacterClass) => {
    const now = Date.now();
    const heroId = createUUID();
    
    const newHero: Character = {
      id: heroId,
      isHero: true,
      status: 'available',
      name,
      class: characterClass,
      lvl: 1,
      stats: { ...STARTING_STATS },
      gold: 0,
      maxGold: CHARACTER_MAX_GOLD.HERO,
      exp: 0,
      expToNextLevel: getExpForLevel(1),
      currentStamina: DEFAULT_MAX_STAMINA,
      maxStamina: DEFAULT_MAX_STAMINA,
      lastStaminaRegenTime: now,
      staminaRegenModifier: 1.0,
      inventory: [],
      maxInventory: MAX_CHARACTER_INVENTORY,
      createdAt: now,
    };

    set({
      mainHero: newHero,
      currentView: GameView.VILLAGE,
    });
  },

  hireAdventurer: (name: string, characterClass: CharacterClass): boolean => {
    const { settlement, adventurers } = get();
    if (adventurers.length >= settlement.maxAdventurerSlots) return false;
    const cost = HIRING_COST[characterClass];
    if (settlement.treasury < cost) return false;
    
    const now = Date.now();
    const newAdventurer: Character = {
      id: createUUID(),
      isHero: false,
      status: 'available',
      name,
      class: characterClass,
      lvl: 1,
      stats: { ...STARTING_STATS },
      gold: 0,
      maxGold: CHARACTER_MAX_GOLD[characterClass],
      exp: 0,
      expToNextLevel: getExpForLevel(1),
      currentStamina: DEFAULT_MAX_STAMINA,
      maxStamina: DEFAULT_MAX_STAMINA,
      lastStaminaRegenTime: now,
      staminaRegenModifier: 1.0,
      inventory: [],
      maxInventory: MAX_CHARACTER_INVENTORY,
      createdAt: now,
    };
    
    set({
      adventurers: [...adventurers, newAdventurer],
      settlement: { ...settlement, treasury: settlement.treasury - cost },
    });
    return true;
  },

  updateCharacter: (characterId: string, updates: Partial<Character>) => {
    const { mainHero, adventurers } = get();
    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, ...updates } });
    } else {
      set({ adventurers: adventurers.map(a => a.id === characterId ? { ...a, ...updates } : a) });
    }
  },

  addExp: (characterId: string, amount: number) => {
    const { mainHero, adventurers } = get();
    const char = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    if (!char) return;

    const newExp = char.exp + amount;
    const { newLevel, remainingExp, levelUps } = calculateLevelUp(newExp, char.lvl);

    const updates = levelUps > 0 
      ? { lvl: newLevel, stats: calculateStatsForLevel(newLevel), exp: remainingExp, expToNextLevel: getExpForLevel(newLevel) }
      : { exp: newExp };

    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, ...updates } });
    } else {
      set({ adventurers: adventurers.map(a => a.id === characterId ? { ...a, ...updates } : a) });
    }
  },

  addGold: (characterId: string, amount: number) => {
    const { mainHero, adventurers } = get();
    const char = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    if (!char) return;
    
    const newGold = Math.min(char.gold + amount, char.maxGold);
    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, gold: newGold } });
    } else {
      set({ adventurers: adventurers.map(a => a.id === characterId ? { ...a, gold: newGold } : a) });
    }
  },

  removeGold: (characterId: string, amount: number): boolean => {
    const { mainHero, adventurers } = get();
    const char = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    if (!char || char.gold < amount) return false;

    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, gold: mainHero.gold - amount } });
    } else {
      set({ adventurers: adventurers.map(a => a.id === characterId ? { ...a, gold: a.gold - amount } : a) });
    }
    return true;
  },

  updateAllStamina: () => {
    const { mainHero, adventurers } = get();
    
    if (mainHero) {
      const { stamina, lastRegenTime } = getCurrentStamina(mainHero);
      if (stamina !== mainHero.currentStamina) {
        set({ mainHero: { ...mainHero, currentStamina: stamina, lastStaminaRegenTime: lastRegenTime } });
      }
    }
    
    const updated = adventurers.map(a => {
      const { stamina, lastRegenTime } = getCurrentStamina(a);
      return stamina !== a.currentStamina ? { ...a, currentStamina: stamina, lastStaminaRegenTime: lastRegenTime } : a;
    });
    
    if (updated.some((a, i) => a !== adventurers[i])) {
      set({ adventurers: updated });
    }
  },

  spendStamina: (characterId: string, amount: number): boolean => {
    const { mainHero, adventurers } = get();
    const char =
      mainHero?.id === characterId
        ? mainHero
        : adventurers.find((a) => a.id === characterId);

    if (!char || char.currentStamina < amount) return false;

    const now = Date.now();

    if (mainHero?.id === characterId) {
      set({
        mainHero: {
          ...mainHero,
          currentStamina: mainHero.currentStamina - amount,
          lastStaminaRegenTime: now, // reset regen baseline
        },
      });
    } else {
      set({
        adventurers: adventurers.map((a) =>
          a.id === characterId
            ? {
                ...a,
                currentStamina: a.currentStamina - amount,
                lastStaminaRegenTime: now, // reset regen baseline
              }
            : a
        ),
      });
    } 

    return true;
  },

  depositGoldToTreasury: (characterId: string) => {
    const { mainHero, adventurers, settlement } = get();
    const char = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    if (!char || char.gold === 0) return;
    
    const goldToDeposit = char.gold;
    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, gold: 0 }, settlement: { ...settlement, treasury: settlement.treasury + goldToDeposit } });
    } else {
      set({ 
        adventurers: adventurers.map(a => a.id === characterId ? { ...a, gold: 0 } : a),
        settlement: { ...settlement, treasury: settlement.treasury + goldToDeposit }
      });
    }
  },

  transferToGlobalStash: (characterId: string, itemIds: string[]) => {
    const { mainHero, adventurers, globalStash } = get();
    const char = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    if (!char) return;
    
    const itemsToTransfer = char.inventory.filter(item => itemIds.includes(item.id));
    const remaining = char.inventory.filter(item => !itemIds.includes(item.id));
    
    if (mainHero?.id === characterId) {
      set({ mainHero: { ...mainHero, inventory: remaining }, globalStash: [...globalStash, ...itemsToTransfer] });
    } else {
      set({ 
        adventurers: adventurers.map(a => a.id === characterId ? { ...a, inventory: remaining } : a),
        globalStash: [...globalStash, ...itemsToTransfer]
      });
    }
  },

  updateStamina: () => {
    get().updateAllStamina?.();
  },
});
