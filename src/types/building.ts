export interface Building {
  id: string;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  baseCost: number;
  resourceType: 'wood' | 'stone' | 'ore' | 'food';
  isUpgrading: boolean;
  upgradeCompleteTime: number | null;
  lastResourceTime: number;
}

export interface BuildingState {
  lumberMill: Building;
  quarry: Building;
  mine: Building;
  farm: Building;
}
