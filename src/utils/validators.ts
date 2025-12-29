import { MAX_LEVEL } from '@constants/game';

export function validateCharacterName(name: string): boolean {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  if (trimmed.length < 1 || trimmed.length > 50) return false;
  const validPattern = /^[a-zA-Z0-9\s'-]+$/;
  return validPattern.test(trimmed);
}

export function validateItemLevel(ilvl: number, characterLevel: number): boolean {
  return ilvl >= 1 && ilvl <= MAX_LEVEL && ilvl <= characterLevel;
}

export function validateGoldAmount(amount: number): boolean {
  return Number.isInteger(amount) && amount >= 0;
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 100);
}

export function canAffordStamina(current: number, cost: number): boolean {
  return current >= cost && cost >= 0;
}
