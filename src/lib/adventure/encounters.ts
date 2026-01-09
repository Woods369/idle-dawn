import type { Encounter } from '@/types/adventure';
import type { Zone } from '@/types/zone';
import { EncounterType as EncounterTypeEnum } from '@/types/adventure';
import { createUUID } from '@/types';

export function generateEncounter(zone: Zone): Encounter {
  const type = zone.isBoss ? EncounterTypeEnum.BOSS : EncounterTypeEnum.REGULAR;
  
  return {
    id: createUUID(),
    type,
    enemyId: zone.id,
    health: 100,
  };
}

export function calculateEncounterDuration(zone: Zone): number {
  return zone.baseDuration;
}
