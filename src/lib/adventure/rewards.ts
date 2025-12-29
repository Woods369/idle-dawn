/**
 * Calculate reward scaling based on character level vs zone level
 * Same level: 100%, +1 level: 75%, +2: 50%, +3: 25%, +4: too low
 */
export function calculateRewardScaling(characterLevel: number, zoneLevel: number): number {
  const levelDiff = characterLevel - zoneLevel;
  
  if (levelDiff <= 0) return 1.0;  // At or below zone level: full rewards
  if (levelDiff === 1) return 0.75; // 1 level above: 75%
  if (levelDiff === 2) return 0.5;  // 2 levels above: 50%
  if (levelDiff === 3) return 0.25; // 3 levels above: 25%
  return 0; // 4+ levels above: too low
}

/**
 * Check if zone is too low level to attempt
 */
export function isZoneTooLow(characterLevel: number, zoneLevel: number): boolean {
  return characterLevel - zoneLevel >= 4;
}

/**
 * Check if zone can be attempted
 */
export function canAttemptZone(characterLevel: number, zoneLevel: number): boolean {
  return characterLevel >= zoneLevel && !isZoneTooLow(characterLevel, zoneLevel);
}
