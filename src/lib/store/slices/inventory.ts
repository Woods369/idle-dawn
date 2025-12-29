import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { Item } from '@/types/item';
import { EquipmentSlot } from '@/types/item';
import { canEquipItem, equipItem as equipItemLib, unequipItem as unequipItemLib } from '@lib/inventory/equipment';
import { addItemToInventory, removeItemFromInventory } from '@lib/inventory/items';

type InventorySlice = Pick<GameState, 'addItem' | 'removeItem' | 'equipItem' | 'unequipItem' | 'sellItem'>;

export const inventorySlice: StateCreator<GameState, [], [], InventorySlice> = (set, get) => ({
  addItem: (item: Item) => {
    const { inventory } = get();
    set({ inventory: addItemToInventory(item, inventory) });
  },
  removeItem: (itemId: string) => {
    const { inventory } = get();
    set({ inventory: removeItemFromInventory(itemId, inventory) });
  },
  equipItem: (item: Item): boolean => {
    const { character, equipped, inventory } = get();
    if (!character || !canEquipItem(item, character)) return false;
    const newEquipped = equipItemLib(item, equipped);
    const newInventory = removeItemFromInventory(item.id, inventory);
    const oldItem = equipped[item.slot];
    const finalInventory = oldItem ? addItemToInventory(oldItem, newInventory) : newInventory;
    set({ equipped: newEquipped, inventory: finalInventory });
    return true;
  },
  unequipItem: (slot: EquipmentSlot) => {
    const { equipped, inventory } = get();
    const item = equipped[slot];
    if (!item) return;
    const newEquipped = unequipItemLib(slot, equipped);
    const newInventory = addItemToInventory(item, inventory);
    set({ equipped: newEquipped, inventory: newInventory });
  },
  sellItem: (itemId: string) => {
    const { inventory, addGold } = get();
    const item = inventory.find((i) => i.id === itemId);
    if (!item) return;
    addGold(item.sellValue);
    set({ inventory: removeItemFromInventory(itemId, inventory) });
  },
});
