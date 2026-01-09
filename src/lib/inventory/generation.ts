import type { Item } from '@/types/item';
import { EquipmentSlot } from '@/types/item';
import { createUUID } from '@/types/base';

// Item tiers with increasing rarity
const ITEM_TIERS = ['common', 'uncommon', 'rare', 'epic', 'legendary'] as const;
const ITEM_TYPES = ['bear', 'jaguar', 'gorilla', 'raven', 'owl', 'dolphin'] as const;

/**
 * Generate a random item for a given equipment slot and level
 */
export function generateItem(slot: EquipmentSlot, ilvl:number, level: number): Item {
  const tierRoll = Math.random();
  let tier: typeof ITEM_TIERS[number];
  if (tierRoll < 0.5) tier = 'common';
  else if (tierRoll < 0.8) tier = 'uncommon';
  else if (tierRoll < 0.9) tier = 'rare';
  else if (tierRoll < 0.95) tier = 'epic';
  else tier = 'legendary';

  const type = ITEM_TYPES[Math.floor(Math.random() * ITEM_TYPES.length)];
  const tierIndex = ITEM_TIERS.indexOf(tier);
  

  // Calculate stat bonuses based on level and tier
  const statBonus = level + (tierIndex * 2);
  
  return {
    id: createUUID(),
    name: `${tier} ${type} ${slot}`,
    tier,
    ilvl,
    slot,
    type,
    stats: { 
      str: statBonus, 
      dex: statBonus, 
      con: statBonus, 
      int: statBonus, 
      wis: statBonus, 
      cha: statBonus 
    },
    sellValue: level * 10 * (tierIndex + 1),
  };
}

/**
 * Randomly select an equipment slot for item generation
 */
export function rollEquipmentSlot(): EquipmentSlot {
  const slots = Object.values(EquipmentSlot);
  return slots[Math.floor(Math.random() * slots.length)];
}

/**
 * Roll for item drops based on zone level and boss status
 * Returns array of generated items
 */
export function rollForItemDrops(zoneLevel: number, isBoss: boolean): Item[] {
  const items: Item[] = [];
  
  // Base drop chance: 40% for regular, 80% for boss
  const dropChance = isBoss ? 0.8 : 0.4;

  const ilvl = zoneLevel + Math.floor(Math.random() * 3);
  
  // Bosses can drop multiple items (1-2)
  const maxDrops = isBoss ? (Math.random() < 0.5 ? 2 : 1) : 1;
  
  for (let i = 0; i < maxDrops; i++) {
    if (Math.random() < dropChance) {
      const slot = rollEquipmentSlot();
      const item = generateItem(slot, ilvl, zoneLevel);
      items.push(item);
    }
  }
  
  return items;
}
