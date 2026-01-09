import { SettlementLevel } from '@/types/settlement';
import type { Settlement } from '@/types/settlement';
import { DEFAULT_RESOURCES } from '@/types/base';

export const MAX_GLOBAL_STASH = 50;

export const SETTLEMENT_CONFIG = {
    [SettlementLevel.VILLAGE]: {
        name: 'Village',
        maxBuildingSlots: 4,
        maxAdventurerSlots: 3,
            upgradeCost: {
                gold: 1000,
                wood: 100,
                stone: 50,
                ore: 25,
            },
    },
    [SettlementLevel.TOWN]: {
        name: 'Town',
        maxBuildingSlots: 6,
        maxAdventurerSlots: 5,
            upgradeCost: {
                gold: 5000,
                wood: 500,
                stone: 250,
                ore: 100,
            },
    },
    [SettlementLevel.CITY]: {
        name: 'City',
        maxBuildingSlots: 8,
        maxAdventurerSlots: 8,
            upgradeCost: {
                gold: 20000,
                wood: 2000,
                stone: 1000,
                ore: 500,
            },
    },
    [SettlementLevel.EMPIRE]: {
        name: 'Empire',
        maxBuildingSlots: 10,
        maxAdventurerSlots: 12,
        upgradeCost: null,  // Max level
    },
};

export const DEFAULT_SETTLEMENT: Settlement = {
    level: SettlementLevel.VILLAGE,
    name: 'Village',
    treasury: 0,
    resources: { ...DEFAULT_RESOURCES },
    maxBuildingSlots: 4,
    maxAdventurerSlots: 3,
};