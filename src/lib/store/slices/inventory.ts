import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { Item } from '@/types/item';
import { EquipmentSlot } from '@/types/item';

export const inventorySlice: StateCreator<GameState, [], [], any> = (set, get) => ({
  addItem: (item: Item) => {
    const { globalStash } = get();
    set({ globalStash: [...globalStash, item] });
  },

  removeItem: (itemId: string) => {
    const { globalStash } = get();
    set({ globalStash: globalStash.filter(i => i.id !== itemId) });
  },

  equipItem: (characterId: string, item: Item): boolean => {
    const { mainHero, adventurers, equipped, globalStash } = get();
    const character = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);
    
    if (!character) return false;

    const charEquipment = equipped[characterId] || {};
    const oldItem = charEquipment[item.slot];

    // Equip new item
    set({
      equipped: {
        ...equipped,
        [characterId]: {
          ...charEquipment,
          [item.slot]: item
        }
      },
      globalStash: oldItem 
        ? [...globalStash.filter(i => i.id !== item.id), oldItem]
        : globalStash.filter(i => i.id !== item.id)
    });

    return true;
  },

  unequipItem: (characterId: string, slot: EquipmentSlot) => {
    const { equipped, globalStash } = get();
    const charEquipment = equipped[characterId];
    
    if (!charEquipment) return;
    
    const item = charEquipment[slot];
    if (!item) return;

    const newCharEquipment = { ...charEquipment };
    delete newCharEquipment[slot];

    set({
      equipped: {
        ...equipped,
        [characterId]: newCharEquipment
      },
      globalStash: [...globalStash, item]
    });
  },

  sellItem: (itemId: string, isGlobalStash: boolean) => {
    const { globalStash, mainHero, addGold, settlement } = get();
    const item = globalStash.find(i => i.id === itemId);
    
    if (!item) return;

    // Add gold to settlement treasury (or main hero if preferred)
    const goldRecipient = mainHero?.id || '';
    if (goldRecipient) {
      addGold?.(goldRecipient, item.sellValue);
    }

    set({ globalStash: globalStash.filter(i => i.id !== itemId) });
  },
});
