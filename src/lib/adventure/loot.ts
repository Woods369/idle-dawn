import type { Zone } from '@/types/zone';
import type { Item } from '@/types/item';
import type { Loot } from '@/types/adventure';
import { EquipmentSlot } from '@/types/item';
import { createUUID } from '@/types/base';
import { GOLD_RANGES, EXP_RANGES, ITEM_DROP_CHANCE, BOSS_BONUS_MULTIPLIER } from '@constants/loot';

export function emptyLoot(): Loot {
  return { gold: 0, exp: 0, items: [] };
}

export function generateLoot(zone: Zone, isBoss: boolean, characterLevel: number): Loot {
  const levelTier = Math.floor((zone.minLevel + zone.maxLevel) / 2);
  const baseGold = GOLD_RANGES[Math.min(levelTier - 1, GOLD_RANGES.length - 1)];
  const baseExp = EXP_RANGES[Math.min(levelTier - 1, EXP_RANGES.length - 1)];
  const multiplier = isBoss ? BOSS_BONUS_MULTIPLIER : 1;
  const ilvl = zone.minLevel + Math.floor(Math.random() * 3);
  
  const gold = Math.floor((baseGold.min + Math.random() * (baseGold.max - baseGold.min)) * multiplier);
  const exp = Math.floor((baseExp.min + Math.random() * (baseExp.max - baseExp.min)) * multiplier);
  
  const items: Item[] = [];
  if (Math.random() < ITEM_DROP_CHANCE * multiplier) {
    const slots = Object.values(EquipmentSlot);
    const slot = slots[Math.floor(Math.random() * slots.length)];
    items.push(generateItem(slot, ilvl, levelTier));
  }
  
  return { gold, exp, items };
}

function generateItem(slot: EquipmentSlot, ilvl:number, levelTier: number): Item {
  const tiers = ['common', 'uncommon', 'rare', 'epic', 'legendary'];
  const tier = tiers[Math.min(Math.floor(Math.random() * 3), tiers.length - 1)];

  const types = ['bear', 'jaguar', 'gorilla', 'raven', 'owl', 'dolphin']
  const type = types[Math.min(Math.floor(Math.random()* 3), types.length - 1)]

  const statBonus = levelTier + (tiers.indexOf(tier) * 2);
  
  return {
    id: createUUID(),
    name: `${tier} ${slot}`,
    tier,
    slot,
    type,
    ilvl,
    stats: { str: statBonus, dex: statBonus, con: statBonus, int: statBonus, wis: statBonus, cha: statBonus },
    sellValue: levelTier * 10 * (tiers.indexOf(tier) + 1),
  };
}

export function combineLoot(loot1: Loot, loot2: Loot): Loot {
  return {
    gold: loot1.gold + loot2.gold,
    exp: loot1.exp + loot2.exp,
    items: [...loot1.items, ...loot2.items],
  };
}
