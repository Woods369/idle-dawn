import { CharacterClass } from '@/types/character';

export const MAX_CHARACTER_INVENTORY = 6;

export const CHARACTER_MAX_GOLD = {
    [CharacterClass.ADVENTURER]: 25,
    [CharacterClass.MERCHANT]: 60,
    HERO: 100,
};

export const DEATH_CHANCE = 0.05;

export const HIRING_COST = {
    [CharacterClass.ADVENTURER]: 50,
    [CharacterClass.MERCHANT]: 90,
};