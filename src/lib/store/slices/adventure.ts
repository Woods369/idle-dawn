import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { Zone } from '@/types/zone';
import type { Adventure } from '@/types/adventure';
import { createUUID } from '@/types/base';
import { AdventureState } from '@/types/adventure';
import { generateLoot } from '@/lib/adventure/loot';
import { ADVENTURE_STAMINA_COST } from '@constants/index';
import { DEATH_CHANCE } from '@constants/character';

export const adventureSlice: StateCreator<GameState, [], [], any> = (set, get) => ({
  startAdventure: (zone: Zone, characterId: string): boolean => {
    const { mainHero, adventurers, spendStamina, updateCharacter, activeAdventures = [] } = get();
    const character = mainHero?.id === characterId ? mainHero : adventurers.find(a => a.id === characterId);

    if (!character) return false;

    const alreadyTraveling = activeAdventures.some(
      (adv) => adv.characterId === characterId && adv.state === AdventureState.TRAVELING
    );

    if (alreadyTraveling) return false;

    if (!spendStamina?.(characterId, ADVENTURE_STAMINA_COST)) return false;

    const newAdventure: Adventure = {
      id: createUUID(),
      characterId,
      zone,
      state: AdventureState.TRAVELING,
      startTime: Date.now(),
      duration: zone.baseDuration,
      timeRemaining: zone.baseDuration,
      encounters: [],
      currentEncounter: 0,
      loot: null,
    };

    // Mark character as adventuring if the status field exists
    updateCharacter?.(characterId, { status: 'adventuring' as any });

    set({ activeAdventures: [...activeAdventures, newAdventure] });
    return true;
  },

  progressEncounter: (adventureId: string) => {
    const { activeAdventures, mainHero, adventurers} = get();
    const adventure = activeAdventures.find(a => a.id === adventureId);
    if (!adventure || adventure.state !== AdventureState.TRAVELING) return;

    const zone = adventure.zone;

    const owner =
      mainHero?.id === adventure.characterId
        ? mainHero
        : adventurers.find(a => a.id === adventure.characterId);

    const characterLevel = owner?.lvl ?? 1;

    const loot = generateLoot(zone, false, characterLevel);

    set({
      activeAdventures: activeAdventures.map(adv =>
        adv.id === adventureId 
          ? { ...adv, state: AdventureState.COMPLETE, loot }
          : adv
      )
    });
  },

  collectLoot: (adventureId: string, selectedItemIds: string[]) => {
    const state = get();
    const {
      activeAdventures,
      mainHero,
      adventurers,
      addGold,
      addExp,
      addItem,
      addToTreasury,
    } = state;

    const adventure = activeAdventures.find((adv) => adv.id === adventureId);
    
    if (!adventure || !adventure.loot) return;

    const { characterId, loot } = adventure;

    const owner = mainHero?.id === characterId
      ? mainHero
      : adventurers.find((a) => a.id === characterId);

    if (!owner) return;

    if (loot.gold && loot.gold > 0) {
      addGold?.(characterId, loot.gold);
      addToTreasury?.(loot.gold);
    }

    if (loot.exp && loot.exp > 0) {
      addExp?.(characterId, loot.exp);
    }

    if (loot.items && loot.items.length > 0) {
      for (const lootedItem of loot.items) {
        addItem?.(lootedItem);
      }
    }

    set({
      activeAdventures: activeAdventures.filter((adv) => adv.id !== adventureId),
    });
  },

  cancelAdventure: (adventureId: string) => {
    const { activeAdventures, updateCharacter } = get();
    const adventure = activeAdventures.find(a => a.id === adventureId);
    
    if (!adventure) return;

    updateCharacter?.(adventure.characterId, { status: 'available' });
    set({ activeAdventures: activeAdventures.filter(a => a.id !== adventureId) });
  },

  updateAdventureTimer: (adventureId: string, timeRemaining: number) => {
    set((state) => ({
      activeAdventures: state.activeAdventures.map((adv) =>
        adv.id === adventureId ? { ...adv, timeRemaining } : adv
      ),
    }));
  },
});