import type { Stats } from '@/types/base';
import type { Equipment } from '@/types/item';
import { STARTING_STATS, STAT_GROWTH_PER_LEVEL } from '@constants/game';

export function calculateStatsForLevel(level: number): Stats {
  return {
    str: STARTING_STATS.str + (level - 1) * STAT_GROWTH_PER_LEVEL.str,
    dex: STARTING_STATS.dex + (level - 1) * STAT_GROWTH_PER_LEVEL.dex,
    con: STARTING_STATS.con + (level - 1) * STAT_GROWTH_PER_LEVEL.con,
    int: STARTING_STATS.int + (level - 1) * STAT_GROWTH_PER_LEVEL.int,
    wis: STARTING_STATS.wis + (level - 1) * STAT_GROWTH_PER_LEVEL.wis,
    cha: STARTING_STATS.cha + (level - 1) * STAT_GROWTH_PER_LEVEL.cha,
  };
}

export function calculateTotalStats(baseStats: Stats, equipment: Equipment): Stats {
  const total = { ...baseStats };
  Object.values(equipment).forEach((item) => {
    if (item?.stats) {
      total.str += item.stats.str || 0;
      total.dex += item.stats.dex || 0;
      total.con += item.stats.con || 0;
      total.int += item.stats.int || 0;
      total.wis += item.stats.wis || 0;
      total.cha += item.stats.cha || 0;
    }
  });
  return total;
}
