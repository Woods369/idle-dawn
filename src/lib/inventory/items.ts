import type { Item } from '@/types/item';

export function addItemToInventory(item: Item, inventory: Item[]): Item[] {
  return [...inventory, item];
}

export function removeItemFromInventory(itemId: string, inventory: Item[]): Item[] {
  return inventory.filter((item) => item.id !== itemId);
}

export function findItemById(itemId: string, inventory: Item[]): Item | null {
  return inventory.find((item) => item.id === itemId) || null;
}
