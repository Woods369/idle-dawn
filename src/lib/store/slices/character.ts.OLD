import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { Character } from '@/types/character';
import { CharacterClass } from '@/types/character';
import { GameView } from '@/types/game';
import { DEFAULT_RESOURCES } from '@/types/base';
import { STARTING_STATS, DEFAULT_MAX_STAMINA, STAMINA_REGEN_MODIFIERS } from '@constants/index';
import { calculateStatsForLevel } from '@lib/character/stats';
import { calculateLevelUp, getExpForLevel } from '@lib/character/experience';
import { getCurrentStamina, spendStamina } from '@lib/character/stamina';
import { AdventureState } from '@/types/adventure';

type CharacterSlice = Pick<GameState, 'createCharacter' | 'updateCharacter' | 'addExp' | 'addGold' | 'removeGold' | 'updateStamina' | 'spendStamina'>;

export const characterSlice: StateCreator<GameState, [], [], CharacterSlice> = (set, get) => ({
  createCharacter: (name: string, characterClass: CharacterClass) => {
    const now = Date.now();
    const newCharacter: Character = {
      name, 
      class: characterClass, 
      lvl: 1, 
      stats: { ...STARTING_STATS },
      gold: 0, 
      exp: 0, 
      expToNextLevel: getExpForLevel(1),
      currentStamina: DEFAULT_MAX_STAMINA, 
      maxStamina: DEFAULT_MAX_STAMINA,
      lastStaminaRegenTime: now,
      staminaRegenModifier: STAMINA_REGEN_MODIFIERS[characterClass] ?? 1.0,
      resources: { ...DEFAULT_RESOURCES }, 
      createdAt: now,
    };
    set({ character: newCharacter, currentView: GameView.VILLAGE });
  },
  
  updateCharacter: (updates: Partial<Character>) => {
    const { character } = get();
    if (!character) return;
    set({ character: { ...character, ...updates } });
  },
  
  addExp: (amount: number) => {
    const { character } = get();
    if (!character) return;
    const newExp = character.exp + amount;
    const { newLevel, remainingExp, levelUps } = calculateLevelUp(newExp, character.lvl);
    if (levelUps > 0) {
      const newStats = calculateStatsForLevel(newLevel);
      const newExpToNext = getExpForLevel(newLevel);
      set({ character: { ...character, lvl: newLevel, stats: newStats, exp: remainingExp, expToNextLevel: newExpToNext } });
    } else {
      set({ character: { ...character, exp: newExp } });
    }
  },
  
  addGold: (amount: number) => {
    const { character } = get();
    if (!character) return;
    set({ character: { ...character, gold: character.gold + amount } });
  },
  
  removeGold: (amount: number): boolean => {
    const { character } = get();
    if (!character || character.gold < amount) return false;
    set({ character: { ...character, gold: character.gold - amount } });
    return true;
  },
  
  updateStamina: () => {
    const state = get();
    const { character, adventure } = state;
    if (!character) return;
    
    // Don't regenerate stamina during active adventure
    if (adventure && adventure.state === AdventureState.IN_PROGRESS) {
      return;
    }
    
    const result = getCurrentStamina(character);
    if (result.stamina !== character.currentStamina) {
      set({ 
        character: { 
          ...character, 
          currentStamina: result.stamina, 
          lastStaminaRegenTime: result.lastRegenTime 
        } 
      });
    }
  },
  
  spendStamina: (amount: number): boolean => {
    const { character } = get();
    if (!character) return false;
    
    const result = spendStamina(character, amount);
    if (result.success && result.remainingStamina !== undefined) {
      set({ 
        character: { 
          ...character, 
          currentStamina: result.remainingStamina,
          lastStaminaRegenTime: Date.now() // Reset regen timer
        } 
      });
      return true;
    }
    return false;
  },
});
