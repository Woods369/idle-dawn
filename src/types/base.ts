export interface Stats {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface Resources {
  wood: number;
  stone: number;
  ore: number;
  food: number;
}

export const DEFAULT_RESOURCES: Resources = {
  wood: 0, stone: 0, ore: 0, food: 0,
};


// Item Unique ID
export type UUID = string;

export function createUUID(): UUID {
  return crypto.randomUUID();
}

export interface BaseItem {
  id: UUID;
  name: string;
  tier: string;
  sellValue: number;
  stats: Stats;
  type: string;
}