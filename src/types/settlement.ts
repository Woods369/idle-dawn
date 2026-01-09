import { Resources } from './base';

export enum SettlementLevel {
    VILLAGE = 1,
    TOWN = 2,
    CITY = 3,
    EMPIRE = 4
}

export interface Settlement {
    level: SettlementLevel;
    name : string;
    treasury: number;
    resources: Resources;
    maxBuildingSlots: number;
    maxAdventurerSlots: number;
}