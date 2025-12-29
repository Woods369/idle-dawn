import { useMemo } from 'react';
import { useGameStore } from '@lib/store';
import { calculateTotalStats } from '@lib/character/stats';
import { shallow } from 'zustand/shallow';
import { Render } from '@/components/ui/Render';
import { StatsList } from '@components/game/StatDisplay';
import { EquipmentDisplay } from '@components/game/EquipmentDisplay';
import { ItemList } from '@components/game/ItemList';

export default function Page() {
  const character = useGameStore((state) => state.character);
  const inventory = useGameStore((state) => state.inventory, shallow);
  const equipped = useGameStore((state) => state.equipped, shallow);
  const equipItem = useGameStore((state) => state.equipItem);
  const unequipItem = useGameStore((state) => state.unequipItem);
  const sellItem = useGameStore((state) => state.sellItem);
  
  // Memoize to prevent infinite loop from selector creating new object
  const totalStats = useMemo(() => {
    if (!character) return null;
    return calculateTotalStats(character.stats, equipped);
  }, [character?.stats, equipped]);

  if (!character) return null;

  const equipmentBonus = totalStats ? {
    str: totalStats.str - character.stats.str,
    dex: totalStats.dex - character.stats.dex,
    con: totalStats.con - character.stats.con,
    int: totalStats.int - character.stats.int,
    wis: totalStats.wis - character.stats.wis,
    cha: totalStats.cha - character.stats.cha,
  } : undefined;

  return (
    <>
      <div className='bg-bg-secondary py-24 px-8'>
        <Render>
          <h1 className="text-title mb-6 text-center">Character</h1>
          
          <div className="flex flex-col lg:flex-row justify-between gap-4">

            {/* Stats */}
            <div className="mb-6 text-center">
              <h2 className="text-xl mb-3">Stats</h2>
              <div >
                <StatsList stats={character.stats} equipmentBonus={equipmentBonus} />
              </div>
            </div>

            {/* Equipment */}
            <div className="mb-6">
              <h2 className="text-heading-sm mb-3">Equipment</h2>
              <div >
                <EquipmentDisplay equipment={equipped} onUnequip={unequipItem} />
              </div>
            </div>

            {/* Inventory */}
            <div className="mb-6">
              <h2 className="text-heading-sm mb-3">Inventory ({inventory.length} items)</h2>
              <div>
                <ItemList items={inventory} onEquip={equipItem} onSell={sellItem} />
              </div>
            </div>
          </div>
        </Render>
      </div>
    </>
  );
}