import type { Equipment } from '@/types/item';
import { EquipmentSlot } from '@/types/item';
import { Button } from '@components/ui/Button';

interface EquipmentDisplayProps {
  equipment: Equipment;
  onUnequip?: (slot: EquipmentSlot) => void;
}

export function EquipmentDisplay({ equipment, onUnequip }: EquipmentDisplayProps) {
  const slots = Object.values(EquipmentSlot);
  
  return (
    <div>
      {slots.map((slot) => {
        const item = equipment[slot];
        return (
          <div key={slot} className="my-2 block mb-10">
            <strong className='font-cinzel'>{slot}</strong>{' '}
            <div>
              {item ? (
              <>
              <div className="block text-xl">
                {item.name}
              </div>

              <div className="flex text-xs font-cinzel justify-between mb-4">
                <div>
                  cha <span> {item.stats.cha} </span>, 
                </div>
                <div>
                  con {item.stats.con}, 
                </div>
                <div>
                  dex {item.stats.dex}, 
                </div>
                <div>
                  int {item.stats.int}, 
                </div>
                <div>
                  str {item.stats.str},
                </div>
                <div>
                  wis {item.stats.wis}
                </div>
              </div>
              {onUnequip && <Button onClick={() => onUnequip(slot)} variant="secondary"> Unequip</Button>}
              </>
              ) : (
              <span className="opacity-50">Empty</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
