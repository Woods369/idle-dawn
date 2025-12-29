import type { Encounter, EncounterType } from '@/types/adventure';
import type { Zone } from '@/types/zone';
import { EncounterType as EncounterTypeEnum } from '@/types/adventure';

function weightedRandom(items: { type: string; weight: number }[]): string {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * total;
  for (const item of items) {
    random -= item.weight;
    if (random <= 0) return item.type;
  }
  return items[0].type;
}

export function generateEncounters(zone: Zone): Encounter[] {
  const numEncounters = 3 + Math.floor(Math.random() * 3);
  const encounters: Encounter[] = [];
  
  for (let i = 0; i < numEncounters - 1; i++) {
    const encounterConfig = zone.encounters.find(e => e.type !== 'Boss') || zone.encounters[0];
    const duration = encounterConfig.minDuration + 
      Math.random() * (encounterConfig.maxDuration - encounterConfig.minDuration);
    encounters.push({
      type: EncounterTypeEnum.REGULAR,
      description: `Fighting ${encounterConfig.type}`,
      duration: Math.floor(duration),
    });
  }
  
  const bossConfig = zone.encounters.find(e => e.type === 'Boss') || zone.encounters[zone.encounters.length - 1];
  const bossDuration = bossConfig.minDuration + 
    Math.random() * (bossConfig.maxDuration - bossConfig.minDuration);
  encounters.push({
    type: EncounterTypeEnum.BOSS,
    description: `Boss Battle!`,
    duration: Math.floor(bossDuration),
  });
  
  return encounters;
}

export function calculateEncounterDuration(encounter: Encounter): number {
  return encounter.duration;
}
