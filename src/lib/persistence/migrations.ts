import type { SaveVersion, SaveDataV1, SaveDataV2 } from '@/types/save';
import { SettlementLevel } from '@/types/settlement';
import { DEFAULT_SETTLEMENT } from '@constants/settlement';
import { MAX_CHARACTER_INVENTORY } from '@constants/character';
import { createUUID } from '@/types/base';

export const CURRENT_VERSION = 'v2' as const;

export function needsMigration(data: { version?: string }): boolean {
  return data.version !== CURRENT_VERSION;
}

export function migrateSave(data: unknown): unknown {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Invalid save data');
  }

  const saveData = data as { version?: string };

  // No version = assume v1
  if (!saveData.version || saveData.version === 'v1') {
    return migrateV1ToV2(data as SaveDataV1);
  }

  return data;
}

function migrateV1ToV2(v1: SaveDataV1): SaveDataV2 {
  const heroId = createUUID();
  
  // Get old character data
  const oldChar = v1.character as any;
  
  // Determine maxGold based on class or default to HERO
  const maxGold = oldChar.isHero !== false ? 100 : 25;
  
  return {
    version: 'v2',
    timestamp: Date.now(),
    
    mainHero: {
      // New fields
      id: heroId,
      isHero: true,
      status: 'available' as const,
      inventory: [],
      maxInventory: MAX_CHARACTER_INVENTORY,
      maxGold: maxGold,
      staminaRegenModifier: oldChar.staminaRegenModifier || 1,
      
      // Migrated fields
      name: oldChar.name,
      class: oldChar.class,
      lvl: oldChar.lvl,
      stats: oldChar.stats,
      gold: oldChar.gold,
      exp: oldChar.exp,
      expToNextLevel: oldChar.expToNextLevel,
      currentStamina: oldChar.currentStamina,
      maxStamina: oldChar.maxStamina,
      lastStaminaRegenTime: oldChar.lastStaminaRegenTime,
      createdAt: oldChar.createdAt,
    },
    
    // New empty arrays
    adventurers: [],
    activeAdventures: [],
    globalStash: v1.inventory || [],  // Move old inventory to global stash
    
    // Convert equipped to be keyed by character ID
    equipped: {
      [heroId]: v1.equipped,
    },
    
    // Create settlement with migrated resources
    settlement: {
      ...DEFAULT_SETTLEMENT,
      resources: oldChar.resources || { wood: 0, stone: 0, ore: 0, food: 0 },
    },
    
    // Keep buildings as-is
    buildings: v1.buildings,
  };
}
