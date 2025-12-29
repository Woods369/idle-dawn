import type { BaseItem, Stats } from './base';

export enum EquipmentSlot {
  HELM = 'helm',
  SHOULDERS = 'shoulders',
  CHEST = 'chest',
  LEGS = 'legs',
  BOOTS = 'boots',
  WRISTS = 'wrists',
  WEAPON = 'weapon',
}

export interface Item extends BaseItem {
  slot: EquipmentSlot;
  stats: Partial<Stats>;
}

export type Equipment = Record<EquipmentSlot, Item | null>;

export const DEFAULT_EQUIPPED: Equipment = {
  [EquipmentSlot.HELM]: null,
  [EquipmentSlot.SHOULDERS]: null,
  [EquipmentSlot.CHEST]: null,
  [EquipmentSlot.LEGS]: null,
  [EquipmentSlot.BOOTS]: null,
  [EquipmentSlot.WRISTS]: null,
  [EquipmentSlot.WEAPON]: null,
};
