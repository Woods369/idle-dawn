import type { Stats } from '@/types/base';

export const MAX_LEVEL = 19;

export const STARTING_STATS: Stats = {
  str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10,
};

export const STAT_GROWTH_PER_LEVEL: Stats = {
  str: 2, dex: 2, con: 2, int: 2, wis: 2, cha: 2,
};
