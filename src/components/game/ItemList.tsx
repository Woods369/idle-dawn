import type { Item, Equipment } from '@/types/item';
import type { Stats } from '@/types/base';
import { Button } from '@components/ui/Button';
import { UUID } from 'node:crypto';

interface ItemListProps {
  items: Item[];
  characterId: string;
  equipped?: Equipment;
  onEquip?: (characterId: string, item: Item) => void;
  onSell?: (characterId: string, item: Item) => void;
}

export function ItemList({ items, characterId, equipped, onEquip, onSell }: ItemListProps) {
  if (items.length === 0) {
    return <div>No items</div>;
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.id} className="my-2">
          <div>
            <strong>{item.name} <em>{item.ilvl}</em></strong> ({item.slot}, {item.tier}) - {item.sellValue}g
          </div>
          {item.stats && (
            <div className="ml-4 text-sm">
              {Object.entries(item.stats).map(([stat, value]) => (
                value > 0 && <span key={stat} className="mr-2">{stat.toUpperCase()}: +{value}</span>
              ))}
            </div>
          )}
          <div className="ml-4 space-x-2">
            {onEquip && <Button onClick={() => onEquip(characterId, item)}>Equip</Button>}
            {onSell && <Button onClick={() => onSell(characterId, item)} variant="secondary">Sell</Button>}
          </div>
        </div>
      ))}
    </div>
  );
}
