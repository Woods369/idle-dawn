import { useEffect, useRef } from 'react';
import { useGameStore } from '@lib/store';
import { AdventureState } from '@/types/adventure';

const GAME_TICK_MS = 200;
const STAMINA_TICK_MS = 3000;
const BUILDINGS_TICK_MS = 1000;
const ADVENTURE_TICK_MS = 100;

export function useGameLoop(isInitialized: boolean) {
  const staminaAccumulatorRef = useRef(0);
  const buildingsAccumulatorRef = useRef(0);
  const adventureAccumulatorRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const intervalIdRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isInitialized) return;

    const store = useGameStore.getState();

    // Initial offline catch-up
    store.updateAllStamina?.();

    // Reset accumulators
    staminaAccumulatorRef.current = 0;
    buildingsAccumulatorRef.current = 0;
    adventureAccumulatorRef.current = 0;
    lastTimeRef.current = performance.now();

    const gameLoop = () => {
      const now = performance.now();
      const lastTime = lastTimeRef.current ?? now;
      const delta = now - lastTime;
      lastTimeRef.current = now;

      const state = useGameStore.getState();

      // Stamina regen
      staminaAccumulatorRef.current += delta;
      if (staminaAccumulatorRef.current >= STAMINA_TICK_MS) {
        staminaAccumulatorRef.current %= STAMINA_TICK_MS;

        const state = useGameStore.getState();

        // Only regen if character is NOT currently adventuring
        const hasActiveAdventureForMainHero = state.activeAdventures.some(
          (adv) =>
            adv.characterId === state.mainHero?.id &&
            adv.state === AdventureState.TRAVELING
        );

        if (!hasActiveAdventureForMainHero) {
          state.updateAllStamina?.();
        }
      }

      // Building upgrades / resource collection
      buildingsAccumulatorRef.current += delta;
      if (buildingsAccumulatorRef.current >= BUILDINGS_TICK_MS) {
        buildingsAccumulatorRef.current %= BUILDINGS_TICK_MS;
        state.checkBuildingUpgrades?.();
        state.collectResources?.();
      }

      // Adventure timers
      adventureAccumulatorRef.current += delta;
      if (adventureAccumulatorRef.current >= ADVENTURE_TICK_MS) {
        adventureAccumulatorRef.current %= ADVENTURE_TICK_MS;

        state.activeAdventures.forEach((adventure) => {
          if (adventure?.state === AdventureState.TRAVELING) {
            const newTime = Math.max(0, adventure.timeRemaining - ADVENTURE_TICK_MS);
            state.updateAdventureTimer?.(adventure.id, newTime);
          }
        });
      }
    };

    intervalIdRef.current = setInterval(gameLoop, GAME_TICK_MS);

    return () => {
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
        intervalIdRef.current = null;
      }
    };
  }, [isInitialized]);
}