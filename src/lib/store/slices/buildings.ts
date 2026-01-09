import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';
import type { BuildingState, Building } from '@/types/building';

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

export const buildingsSlice: StateCreator<GameState, [], [], any> = (set, get) => ({
  buildings: DEFAULT_BUILDINGS,

  startBuildingUpgrade: (buildingId: keyof BuildingState): boolean => {
    const state = get();
    const building = state.buildings[buildingId];
    const { settlement } = state;

    if (!settlement || !building) return false;
    if (building.level >= building.maxLevel) return false;
    if (building.isUpgrading) return false;

    const cost = calculateUpgradeCost(building.baseCost, building.level);
    
    // Check if settlement has enough gold
    if (settlement.treasury < cost) return false;

    // Deduct gold and start upgrade
    const duration = getUpgradeDuration(building.level);
    const completeTime = Date.now() + duration;

    set({
      settlement: {
        ...settlement,
        treasury: settlement.treasury - cost,
      },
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
  },

  checkBuildingUpgrades: () => {
    const state = get();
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
          lastResourceTime: now,
        };
        updated = true;
      }
    });

    if (updated) {
      set({ buildings: newBuildings });
    }
  },

  collectResources: () => {
    const state = get();
    const { settlement } = state;
    if (!settlement) return;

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
      const hasResources = resourceDeltas.wood || resourceDeltas.stone || resourceDeltas.ore || resourceDeltas.food;
      
      if (hasResources) {
        set({
          buildings: newBuildings,
          settlement: {
            ...settlement,
            resources: {
              wood: settlement.resources.wood + resourceDeltas.wood,
              stone: settlement.resources.stone + resourceDeltas.stone,
              ore: settlement.resources.ore + resourceDeltas.ore,
              food: settlement.resources.food + resourceDeltas.food,
            },
          },
        });
      } else {
        set({ buildings: newBuildings });
      }
    }
  },
});
