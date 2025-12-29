import type { Equipment, Item } from '@/types/item';
import type { Character } from '@/types/character';

export function canEquipItem(item: Item, character: Character): boolean {
  return true;
}

export function equipItem(item: Item, equipment: Equipment): Equipment {
  return { ...equipment, [item.slot]: item };
}

export function unequipItem(slot: keyof Equipment, equipment: Equipment): Equipment {
  return { ...equipment, [slot]: null };
}
