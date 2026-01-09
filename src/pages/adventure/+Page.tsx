import { useEffect } from 'react';

import { navigate } from 'vike/client/router';

import { useGameStore } from '@lib/store';

import { ZONES } from '@constants/zones';

import { canAttemptZone, isZoneTooLow, calculateRewardScaling } from '@lib/adventure/rewards';

import { AdventureState } from '@/types/adventure';

export default function Page() {
  const mainHero = useGameStore((state) => state.mainHero);

  useEffect(() => {
    if (!mainHero) {
      navigate('/');
    }
  }, [mainHero]);

  const activeAdventures = useGameStore((state) => state.activeAdventures);
  const startAdventure = useGameStore((state) => state.startAdventure);
  const collectLoot = useGameStore((state) => state.collectLoot);
  const cancelAdventure = useGameStore((state) => state.cancelAdventure);

  useEffect(() => {
  if (!mainHero) return;

  const interval = setInterval(() => {
    const state = useGameStore.getState();
    const adv = state.activeAdventures.find(
      a => a.characterId === mainHero.id && a.state === AdventureState.TRAVELING
    );
    if (!adv) return;

    const now = Date.now();
    const endTime = adv.startTime + adv.duration;
    const remaining = Math.max(0, endTime - now);

    state.updateAdventureTimer?.(adv.id, remaining);

    if (remaining <= 0) {
      state.progressEncounter?.(adv.id);
    }
  }, 250); // 200–250ms feels smooth; 1000ms is also fine if you want chunky ticks

  return () => clearInterval(interval);
}, [mainHero?.id]);

  if (!mainHero) return null;

  const hasEnoughStamina = mainHero.currentStamina >= 100;

  return (
    <>
      <div className='bg-bg-secondary py-24'>
        <div className="mx-6">
          <h1 className="text-4xl mb-4">Adventure</h1>

          <div className="mb-8">
            <p>Choose a zone to embark.</p>
          </div>
        </div>

        <div className="space-y-3 lg:space-0 lg:grid lg:grid-cols-3 lg:gap-0">
          {ZONES.map((zone) => {
            const adventure = activeAdventures.find(adv => 
              adv.characterId === mainHero.id && adv.zone.id === zone.id
            );
            
            const isInProgress = adventure?.state === AdventureState.TRAVELING;
            const isComplete = adventure?.state === AdventureState.COMPLETE;
            
            const tooLow = isZoneTooLow(mainHero.lvl, zone.level);
            const canAttempt = canAttemptZone(mainHero.lvl, zone.level);
            const scaling = calculateRewardScaling(mainHero.lvl, zone.level);
            const scaledGold = Math.floor(zone.baseGold * scaling);
            const scaledExp = Math.floor(zone.baseExp * scaling);
            
            return (
              <div key={zone.id} className="adventure-card relative overflow-hidden eto-black m-0" data-is-progress={isInProgress} data-can-attempt={canAttempt}>
                {zone.imagePath && <img src={zone.imagePath} className='absolute opacity-75 z-10' alt={zone.name} />}
                <div className="flex justify-between flex-col place-items-end top-0 left-0 z-20 relative p-4">
                  
                  {/* Conditional Text */}
                  <div className='w-full'>
                    {!adventure && (  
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
                              ⚠ {Math.round(scaling * 100)}% rewards (you are {mainHero.lvl - zone.level} level{mainHero.lvl - zone.level > 1 ? 's' : ''} above this zone)
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {isInProgress && adventure && (
                      <>
                        <h3 className="text-xl mb-1">
                          {zone.name} {zone.isBoss && 'BOSS BATTLE'}
                        </h3>
                        <div className="text-lg mb-2">
                          Fighting in {zone.name}
                        </div>
                        <div className="text-3xl font-bold text-blue-400">
                          {Math.ceil(adventure.timeRemaining / 1000)}s
                        </div>
                      </>
                    )}

                    {isComplete && adventure && (
                      <>
                        <h3 className="text-xl mb-1 text-green-400">✓ Victory!</h3>
                        <div className="text-lg mb-2">Completed {zone.name}</div>
                        {adventure.loot && (
                          <div className="text-sm space-y-1">
                            <div>{adventure.loot.gold} gold</div>
                            <div>{adventure.loot.exp} exp</div>
                            {adventure.loot.items && adventure.loot.items.length > 0 && (
                              <div>{adventure.loot.items.length} item{adventure.loot.items.length > 1 ? 's' : ''}</div>
                            )}
                            {scaling < 1 && (
                              <div className="text-warning mt-1">
                                ({Math.round(scaling * 100)}% rewards - overleveled)
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  
                  <div>
                    {!adventure && (
                      <>
                        {!hasEnoughStamina ? (
                          <div className="text-sm text-red-600">
                            Need 100 stamina
                          </div>
                        ) : tooLow ? (
                          <div className="text-sm text-muted">Too Low Level</div>
                        ) : mainHero.lvl < zone.level ? (
                          <div className="text-sm text-red-600">
                            Need Level {zone.level}
                          </div>
                        ) : (
                          <button
                            onClick={() => startAdventure(zone, mainHero.id)}
                            className="px-4 py-2 bg-green-400 text-white hover:bg-accent-hover"
                          >
                            Start Adventure
                          </button>
                        )}
                      </>
                    )}

                    {isInProgress && adventure && (
                      <button
                        onClick={() => cancelAdventure(adventure.id)}
                        className="px-4 py-2 bg-red-500 text-white hover:bg-red-600"
                      >
                        Flee
                      </button>
                    )}

                    {isComplete && adventure && (
                      <button
                        onClick={() => collectLoot(adventure.id, [])}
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
