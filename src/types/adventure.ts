import type { Zone } from './zone';
import type { Item } from './item';

export enum AdventureState {
  IN_PROGRESS = 'in_progress',
  COMPLETE = 'complete',
}

export interface Adventure {
  zone: Zone;
  state: AdventureState;
  startTime: number;
  duration: number;
  timeRemaining: number;
  rewardGold: number;
  rewardExp: number;
  rewardItems: Item[];
  rewardScaling: number;
}
