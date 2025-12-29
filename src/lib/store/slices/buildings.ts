import type { StateCreator } from 'zustand';
import type { GameState } from '@types/game';
import type { BuildingState, Building } from '@types/building';

const createDefaultBuilding = (
  id: string,
  name: string,
  description: string,
  resourceType: Building['resourceType'],
  baseCost: number
): Building => ({
  id,
  name,
  description,
  level: 0,
  maxLevel: 3,
  baseCost,
  resourceType,
  isUpgrading: false,
  upgradeCompleteTime: null,
  lastResourceTime: Date.now(),
});

export const DEFAULT_BUILDINGS: BuildingState = {
  lumberMill: createDefaultBuilding('lumberMill', 'Lumber Mill', 'Produces wood for construction', 'wood', 50),
  quarry: createDefaultBuilding('quarry', 'Quarry', 'Extracts stone from the earth', 'stone', 75),
  mine: createDefaultBuilding('mine', 'Mine', 'Mines valuable ore', 'ore', 100),
  farm: createDefaultBuilding('farm', 'Farm', 'Grows crops and raises livestock', 'food', 60),
};

const getUpgradeDuration = (level: number): number => {
  // 0->1: 9s, 1->2: 18s, 2->3: 27s
  return (level + 1) * 9000;
};

const getResourceInterval = (level: number): number => {
  // Level 1: 5s, Level 2: 3s, Level 3: 3s
  if (level === 0) return 0;
  if (level === 1) return 5000;
  return 3000;
};

const calculateUpgradeCost = (baseCost: number, level: number): number => {
  return Math.floor(baseCost * Math.pow(1.5, level));
};

export interface BuildingsSlice {
  buildings: BuildingState;
  startBuildingUpgrade: (buildingId: keyof BuildingState) => boolean;
  checkBuildingUpgrades: () => void;
  collectResources: () => void;
}

export const buildingsSlice: StateCreator<GameState & BuildingsSlice, [], [], BuildingsSlice> = (set, get) => ({
  buildings: DEFAULT_BUILDINGS,

  startBuildingUpgrade: (buildingId: keyof BuildingState): boolean => {
    const state = get() as GameState & BuildingsSlice;
    const building = state.buildings[buildingId];
    const { character, removeGold } = state;

    if (!character || !building) return false;
    if (building.level >= building.maxLevel) return false;
    if (building.isUpgrading) return false;

    const cost = calculateUpgradeCost(building.baseCost, building.level);
    const success = removeGold(cost);

    if (success) {
      const duration = getUpgradeDuration(building.level);
      const completeTime = Date.now() + duration;

      set({
        buildings: {
          ...state.buildings,
          [buildingId]: {
            ...building,
            isUpgrading: true,
            upgradeCompleteTime: completeTime,
          },
        },
      });
      return true;
    }

    return false;
  },

  checkBuildingUpgrades: () => {
    const state = get() as GameState & BuildingsSlice;
    const now = Date.now();
    let updated = false;
    const newBuildings = { ...state.buildings };

    Object.keys(newBuildings).forEach((key) => {
      const buildingId = key as keyof BuildingState;
      const building = newBuildings[buildingId];

      if (building.isUpgrading && building.upgradeCompleteTime && now >= building.upgradeCompleteTime) {
        newBuildings[buildingId] = {
          ...building,
          level: building.level + 1,
          isUpgrading: false,
          upgradeCompleteTime: null,
          lastResourceTime: now, // Reset to prevent retroactive resource generation
        };
        updated = true;
      }
    });

    if (updated) {
      set({ buildings: newBuildings });
    }
  },

  collectResources: () => {
    const state = get() as GameState & BuildingsSlice;
    const { character, updateCharacter } = state;
    if (!character) return;

    const now = Date.now();
    let updated = false;
    const newBuildings = { ...state.buildings };
    const resourceDeltas = { wood: 0, stone: 0, ore: 0, food: 0 };

    Object.keys(newBuildings).forEach((key) => {
      const buildingId = key as keyof BuildingState;
      const building = newBuildings[buildingId];

      if (building.level > 0 && !building.isUpgrading) {
        const interval = getResourceInterval(building.level);
        const timeSinceLastResource = now - building.lastResourceTime;

        if (timeSinceLastResource >= interval) {
          const resourcesGenerated = Math.floor(timeSinceLastResource / interval);
          resourceDeltas[building.resourceType] += resourcesGenerated;
          
          newBuildings[buildingId] = {
            ...building,
            lastResourceTime: now,
          };
          updated = true;
        }
      }
    });

    if (updated) {
      // Batch both buildings and character updates into a single set() call
      const hasResources = resourceDeltas.wood || resourceDeltas.stone || resourceDeltas.ore || resourceDeltas.food;
      
      if (hasResources) {
        // Single set() call updates both buildings AND character
        set({
          buildings: newBuildings,
          character: {
            ...character,
            resources: {
              wood: character.resources.wood + resourceDeltas.wood,
              stone: character.resources.stone + resourceDeltas.stone,
              ore: character.resources.ore + resourceDeltas.ore,
              food: character.resources.food + resourceDeltas.food,
            },
          },
        });
      } else {
        // No resources, just update buildings
        set({ buildings: newBuildings });
      }
    }
  },
});
