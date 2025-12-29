import { EXP_TABLE, BASE_EXP, EXP_DECAY_RATE, MIN_EXP_MULTIPLIER, MAX_EXP_MULTIPLIER, MAX_LEVEL } from '@constants/index';

export function calculateLevelUp(currentExp: number, currentLevel: number): { newLevel: number; remainingExp: number; levelUps: number } {
  let exp = currentExp;
  let level = currentLevel;
  let levelUps = 0;
  const maxIterations = MAX_LEVEL - currentLevel;
  let iterations = 0;
  while (level < MAX_LEVEL && iterations < maxIterations) {
    const expNeeded = getExpForLevel(level);
    if (exp < expNeeded) break;
    exp -= expNeeded;
    level++;
    levelUps++;
    iterations++;
  }
  return { newLevel: level, remainingExp: exp, levelUps };
}

export function getExpForLevel(level: number): number {
  if (level >= MAX_LEVEL) return 0;
  return EXP_TABLE[level] || 100;
}

export function calculateExpReward(zoneLevel: number, characterLevel: number, isBoss: boolean): number {
  let exp = BASE_EXP * zoneLevel;
  const levelDiff = characterLevel - zoneLevel;
  if (levelDiff > 0) {
    const multiplier = Math.pow(EXP_DECAY_RATE, levelDiff);
    exp *= Math.max(multiplier, MIN_EXP_MULTIPLIER);
  }
  if (isBoss) exp *= MAX_EXP_MULTIPLIER;
  return Math.floor(exp);
}
