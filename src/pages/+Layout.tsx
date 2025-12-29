import { useEffect } from 'react';
import { useGameStore } from '@lib/store';
import { Render } from '@/components/ui/Render';
import { AdventureState } from '@/types/adventure';
import '../styles/global.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  // Only subscribe to isInitialized - character is handled by CharacterStats component
  const isInitialized = useGameStore((state) => state.isInitialized);
  

  // Initialize game from save ONCE on mount
  useEffect(() => {
    useGameStore.getState().initializeFromSave();
  }, []); // Empty deps - only run once

  // Update stamina every 3 seconds (only after initialized)
  useEffect(() => {
    if (!isInitialized) return;
    
    const interval = setInterval(() => {
      useGameStore.getState().updateStamina?.();
    }, 3000);
    return () => clearInterval(interval);
  }, [isInitialized]);

  // Building upgrades + resource collectiion time /s (only after initialized)
  useEffect(() => {
    if (!isInitialized) return;
    
    const interval = setInterval(() => {
      useGameStore.getState().checkBuildingUpgrades?.();
      useGameStore.getState().collectResources?.();
    }, 1000);
    return () => clearInterval(interval);
  }, [isInitialized]);

  // This is updating the adventure timer every 100ms (only after initialized)
  useEffect(() => {
    if (!isInitialized) return;
    const interval = setInterval(() => {
      const adventure = useGameStore.getState().adventure;
      if (adventure && adventure.state === AdventureState.IN_PROGRESS) {
        const newTime = Math.max(0, adventure.timeRemaining - 100);
        useGameStore.getState().updateAdventureTimer?.(newTime);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isInitialized]);

  return (
    <>
        <Render>
          {children}
        </Render>
    </>
  );
}
