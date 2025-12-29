import type { Zone } from '@/types/zone';
import { ZONES } from '@constants/zones';

export function getAllZones(): Zone[] {
  return ZONES;
}

export function getAvailableZones(characterLevel: number): Zone[] {
  return ZONES.filter((zone) => characterLevel >= zone.level);
}

export function getZoneById(id: string): Zone | null {
  return ZONES.find((zone) => zone.id === id) || null;
}

export function isZoneUnlocked(zone: Zone, characterLevel: number): boolean {
  return characterLevel >= zone.level;
}

export function canEnterZone(zone: Zone, characterLevel: number): boolean {
  return characterLevel >= zone.level;
}
