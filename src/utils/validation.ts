import { z } from 'zod';
import { CharacterClass } from '@/types/character';
import { EquipmentSlot } from '@/types/item';
import { MAX_LEVEL } from '@constants/game';

export const StatsSchema = z.object({
  str: z.number().min(0),
  dex: z.number().min(0),
  con: z.number().min(0),
  int: z.number().min(0),
  wis: z.number().min(0),
  cha: z.number().min(0),
});

export const ResourcesSchema = z.object({
  wood: z.number().min(0),
  stone: z.number().min(0),
  ore: z.number().min(0),
  food: z.number().min(0),
});

export const ItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  tier: z.string(),
  slot: z.nativeEnum(EquipmentSlot),
  stats: z.object({
    str: z.number().min(0).optional(),
    dex: z.number().min(0).optional(),
    con: z.number().min(0).optional(),
    int: z.number().min(0).optional(),
    wis: z.number().min(0).optional(),
    cha: z.number().min(0).optional(),
  }),
  sellValue: z.number().min(0),
});

export const CharacterSchema = z.object({
  name: z.string().min(1).max(50),
  class: z.nativeEnum(CharacterClass),
  lvl: z.number().min(1).max(MAX_LEVEL),
  stats: StatsSchema,
  gold: z.number().min(0),
  exp: z.number().min(0),
  expToNextLevel: z.number().min(0),
  currentStamina: z.number().min(0),
  maxStamina: z.number().min(0),
  lastStaminaRegenTime: z.number(),
  staminaRegenModifier: z.number().min(0).default(1.0),
  resources: ResourcesSchema,
  createdAt: z.number(),
});

export const EquippedItemsSchema = z.record(
  z.nativeEnum(EquipmentSlot),
  ItemSchema.nullable()
);

const BuildingSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  level: z.number().min(0),
  maxLevel: z.number().min(0),
  baseCost: z.number().min(0),
  resourceType: z.enum(['wood', 'stone', 'ore', 'food']),
  isUpgrading: z.boolean(),
  upgradeCompleteTime: z.number().nullable(),
  lastResourceTime: z.number(),
});

const BuildingStateSchema = z.object({
  lumberMill: BuildingSchema,
  quarry: BuildingSchema,
  mine: BuildingSchema,
  farm: BuildingSchema,
});

// Adventure schemas - MUST be defined before SaveDataSchema
const ZoneSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  level: z.number().min(0),
  baseDuration: z.number().min(0),
  isBoss: z.boolean(),
  baseGold: z.number().min(0),
  baseExp: z.number().min(0),
});

const AdventureSchema = z.object({
  zone: ZoneSchema,
  state: z.enum(['in_progress', 'complete']),
  startTime: z.number(),
  duration: z.number(),
  timeRemaining: z.number(),
  rewardGold: z.number(),
  rewardExp: z.number(),
  rewardScaling: z.number(),
});

export const SaveDataSchema = z.object({
  version: z.literal('v1'),
  timestamp: z.number(),
  character: CharacterSchema,
  inventory: z.array(ItemSchema),
  equipped: EquippedItemsSchema,
  buildings: BuildingStateSchema,
  adventure: AdventureSchema.nullable(),
});

export type ValidatedSaveData = z.infer<typeof SaveDataSchema>;
