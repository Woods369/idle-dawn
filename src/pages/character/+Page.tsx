import { useMemo, useEffect } from 'react';
import { navigate } from 'vike/client/router';
import { useGameStore } from '@lib/store';
import { calculateTotalStats } from '@lib/character/stats';
import { StatsList } from '@components/game/StatDisplay';
import { EquipmentDisplay } from '@components/game/EquipmentDisplay';
import { ItemList } from '@components/game/ItemList';
import type { Item, EquipmentSlot, Equipment } from '@/types/item';
import { DEFAULT_EQUIPPED } from '@/types/item';

export default function Page() {
  const mainHero = useGameStore((state) => state.mainHero);

  useEffect(() => {
    if (!mainHero) {
      navigate('/');
    }
  }, [mainHero]);

  const globalStash = useGameStore((state) => state.globalStash);
  const allEquipped = useGameStore((state) => state.equipped);
  const equipItem = useGameStore((state) => state.equipItem);
  const unequipItem = useGameStore((state) => state.unequipItem);
  const sellItem = useGameStore((state) => state.sellItem);
  
  const handleUnequipItem = (slot: EquipmentSlot) => {
    if (mainHero) unequipItem(mainHero.id, slot);
  };
  
  const handleSellItem = (characterId: string, item: Item) => {
    sellItem(item.id, true);
  };
  
  const equipped: Equipment = mainHero ? (allEquipped[mainHero.id] || DEFAULT_EQUIPPED) : DEFAULT_EQUIPPED;
  
  const totalStats = useMemo(() => {
    if (!mainHero) return null;
    return calculateTotalStats(mainHero.stats, equipped);
  }, [mainHero?.stats, equipped]);

  if (!mainHero) return null;

  const equipmentBonus = totalStats ? {
    str: totalStats.str - mainHero.stats.str,
    dex: totalStats.dex - mainHero.stats.dex,
    con: totalStats.con - mainHero.stats.con,
    int: totalStats.int - mainHero.stats.int,
    wis: totalStats.wis - mainHero.stats.wis,
    cha: totalStats.cha - mainHero.stats.cha,
  } : undefined;

  return (
    <>
      <div className='bg-bg-secondary py-24 px-8'>
          <h1 className="text-title mb-6 text-center">Character</h1>
          
          <div className="flex flex-col lg:flex-row justify-between gap-4">
            <div className="mb-6 text-center">
              <h2 className="text-xl mb-3">Stats</h2>
              <div>
                <StatsList stats={mainHero.stats} equipmentBonus={equipmentBonus} />
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-heading-sm mb-3">Equipment</h2>
              <div>
                <EquipmentDisplay equipment={equipped} onUnequip={handleUnequipItem} />
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl mb-3">Inventory</h2>
              <div>
                <ItemList 
                  items={globalStash} 
                  characterId={mainHero.id}
                  equipped={equipped}
                  onEquip={equipItem} 
                  onSell={handleSellItem} 
                />
              </div>
            </div>
          </div>
      </div>
    </>
  );
}
