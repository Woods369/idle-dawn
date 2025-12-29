import { useState, useEffect } from 'react';
import { navigate } from 'vike/client/router';
import { useGameStore } from '@lib/store';

export default function Page() {
  const character = useGameStore((state) => state.character);
  const buildings = useGameStore((state) => state.buildings);
  const startBuildingUpgrade = useGameStore((state) => state.startBuildingUpgrade);
  
  // Force re-render every second to update countdown timers
  const [, setTick] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Redirect to home if no character
  useEffect(() => {
    if (!character) {
      navigate('/');
    }
  }, [character]);

  if (!character) return null;

  const calculateUpgradeCost = (baseCost: number, level: number) => {
    return Math.floor(baseCost * Math.pow(1.5, level));
  };

  const getResourceInterval = (level: number) => {
    if (level === 0) return 0;
    if (level === 1) return 5;
    return 3;
  };

  const getUpgradeDuration = (level: number) => {
    return (level + 1) * 9;
  };

  const buildingArray = Object.values(buildings);

  return (
    <>
      <div className='py-24 px-8 bg-bg-secondary'>
        <h1 className="text-title mb-6">Village</h1>

        <div>
          <h2 className="text-heading-sm mb-0">Buildings</h2>
          <p className="text-sm text-secondary mb-4">
            Upgrade buildings to generate resources over time
          </p>
          
          <div className="flex flex-col lg:flex-row gap-5 justify-between">
            {buildingArray.map(building => {
              const cost = calculateUpgradeCost(building.baseCost, building.level);
              const canAfford = character.gold >= cost;
              const isMaxLevel = building.level >= building.maxLevel;
              const resourceInterval = getResourceInterval(building.level);
              const upgradeDuration = getUpgradeDuration(building.level);
              
              const timeRemaining = building.upgradeCompleteTime 
                ? Math.max(0, Math.ceil((building.upgradeCompleteTime - Date.now()) / 1000))
                : 0;
            
              return (
                <div key={building.id} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="text-lg">{building.name} (Level {building.level}/{building.maxLevel})</h3>
                      <p className="text-sm text-secondary">{building.description}</p>
                    </div>
                  </div>
                  
                  {building.level > 0 && !building.isUpgrading && (
                    <div className="text-sm mb-2 text-success">
                      Produces: 1 {building.resourceType} every {resourceInterval}s
                    </div>
                  )}
                  
                  {building.isUpgrading && (
                    <div className="text-sm mb-2 text-warning">
                      Upgrading... {timeRemaining}s
                    </div>
                  )}
                  
                  {!isMaxLevel && !building.isUpgrading && (
                    <button
                      onClick={() => startBuildingUpgrade(building.id as any)}
                      disabled={!canAfford}
                      className={`text-sm ${canAfford ? 'text-accent hover:text-accent-hover' : 'text-muted'}`}
                    >
                      Upgrade for {cost} gp (takes {upgradeDuration}s)
                    </button>
                  )}
                  
                  {isMaxLevel && (
                    <div className="text-sm text-success">Max Level</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
