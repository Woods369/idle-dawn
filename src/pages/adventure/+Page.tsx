import { useState, useEffect } from 'react';
import { useGameStore } from '@lib/store';

import { ZONES } from '@constants/zones';
import { canAttemptZone, isZoneTooLow, calculateRewardScaling } from '@lib/adventure/rewards';
import { AdventureState } from '@/types/adventure';

export default function Page() {
  const character = useGameStore((state) => state.character);
  const adventure = useGameStore((state) => state.adventure);
  const collectLoot = useGameStore((state) => state.collectLoot);
  
  // Force re-render every second for timers
  const [, setTick] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!character) return null;

  const hasEnoughStamina = character.currentStamina >= 100;

  return (
    <>
      <div>
        <h1 className="text-4xl mb-4">Adventure</h1>

        <div className="mb-8">
          <p>Choose a zone to adventure in. Each adventure is a single encounter.</p>
        </div>

        <div className="space-y-3 lg:space-0 lg:grid lg:grid-cols-3 lg:gap-0">
          {ZONES.map((zone) => {
            // Check if this zone is the active adventure
            const isActiveZone = adventure?.zone.id === zone.id;
            const isInProgress = isActiveZone && adventure.state === AdventureState.IN_PROGRESS;
            const isComplete = isActiveZone && adventure.state === AdventureState.COMPLETE;
            
            const tooLow = isZoneTooLow(character.lvl, zone.level);
            const canAttempt = canAttemptZone(character.lvl, zone.level);
            const scaling = calculateRewardScaling(character.lvl, zone.level);
            const scaledGold = Math.floor(zone.baseGold * scaling);
            const scaledExp = Math.floor(zone.baseExp * scaling);
            
            return (
              <div key={zone.id} className="relative overflow-hidden eto-black m-0" data-is-progress={isInProgress}>
                {zone.imagePath && <img src={zone.imagePath} className='absolute opacity-75 z-10' alt={zone.name} />}
                <div className="flex justify-between flex-col place-items-end top-0 left-0 z-20 relative p-4">
                  
                  {/* LEFT SIDE - Dynamic content based on state */}
                  <div className='w-full'>
                    
                    {/* STATE 1: Idle - Zone Info */}
                    {!isActiveZone && (
                      <>
                        <h3 className="text-xl mb-1 flex items-center justify-between w-full">
                          {zone.name} {zone.isBoss && 'BOSS'} 
                          <span className="text-sm text-secondary ml-2">
                            {zone.level}
                          </span>
                        </h3>
                        <p className="text-lg text-secondary mb-2">{zone.description}</p>
                        <div className="text-sm">
                          <div className='text-xl'>{zone.baseDuration / 1000} seconds</div>
                          <div className='text-lg'>{scaledGold} gold, {scaledExp} exp</div>
                          {scaling < 1 && scaling > 0 && (
                            <div className="text-warning mt-1">
                              ⚠ {Math.round(scaling * 100)}% rewards (you are {character.lvl - zone.level} level{character.lvl - zone.level > 1 ? 's' : ''} above this zone)
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {/* STATE 2: In Progress - Timer & Combat */}
                    {isInProgress && adventure && (
                      <>
                        <h3 className="text-xl mb-1">
                          {zone.name} {zone.isBoss && 'BOSS BATTLE'}
                        </h3>
                        <div className="text-lg mb-2">
                          ⚔️ Fighting in {zone.name}
                        </div>
                        <div className="text-3xl font-bold text-blue-400">
                          ⏱ {Math.ceil(adventure.timeRemaining / 1000)}s
                        </div>
                      </>
                    )}

                    {/* STATE 3: Complete - Rewards */}
                    {isComplete && adventure && (
                      <>
                        <h3 className="text-xl mb-1 text-green-400">✓ Victory!</h3>
                        <div className="text-lg mb-2">Completed {zone.name}</div>
                        <div className="text-sm space-y-1">
                          <div>{adventure.rewardGold} gold</div>
                          <div>{adventure.rewardExp} exp</div>
                          {adventure.rewardItems && adventure.rewardItems.length > 0 && (
                            <div>{adventure.rewardItems.length} item{adventure.rewardItems.length > 1 ? 's' : ''}</div>
                          )}
                          {adventure.rewardScaling < 1 && (
                            <div className="text-warning mt-1">
                              ({Math.round(adventure.rewardScaling * 100)}% rewards - overleveled)
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* RIGHT SIDE - Action button */}
                  <div>
                    {!isActiveZone && (
                      <>
                        {!hasEnoughStamina ? (
                          <div className="text-sm text-red-600">
                            Need 100 stamina
                          </div>
                        ) : tooLow ? (
                          <div className="text-sm text-muted">Too Low Level</div>
                        ) : character.lvl < zone.level ? (
                          <div className="text-sm text-red-600">
                            Need Level {zone.level}
                          </div>
                        ) : (
                          <button
                            onClick={() => useGameStore.getState().startAdventure?.(zone)}
                            className="px-4 py-2 bg-green-400 text-white hover:bg-accent-hover"
                          >
                            Start Adventure
                          </button>
                        )}
                      </>
                    )}

                    {isInProgress && (
                      <button
                        onClick={() => useGameStore.getState().cancelAdventure?.()}
                        className="px-4 py-2 bg-red-500 text-white hover:bg-red-600"
                      >
                        Flee
                      </button>
                    )}

                    {isComplete && (
                      <button
                        onClick={() => collectLoot()}
                        className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600"
                      >
                        Collect Loot
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
