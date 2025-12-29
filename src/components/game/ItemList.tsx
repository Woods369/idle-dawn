import type { Item } from '@/types/base';
import { Button } from '@components/ui/Button';

interface ItemListProps {
  items: Item[];
  onEquip?: (item: Item) => void;
  onSell?: (itemId: string) => void;
  showActions?: boolean;
}

export function ItemList({ items, onEquip, onSell, showActions = true }: ItemListProps) {
  if (items.length === 0) return <div>No items</div>;
  
  return (
    <div>
      {items.map((item) => (
        <div key={item.id} className="my-2">
          <div>
            <strong>{item.name}</strong> ({item.slot}, {item.tier}) - {item.sellValue}g
          </div>
          {item.stats && (
            <div className="ml-4 text-sm">
              {Object.entries(item.stats).map(([stat, value]) => (
                value > 0 && <span key={stat} className="mr-2">{stat.toUpperCase()}: +{value}</span>
              ))}
            </div>
          )}
          {showActions && (
            <div className="ml-4 space-x-2">
              {onEquip && <Button onClick={() => onEquip(item)}>Equip</Button>}
              {onSell && <Button onClick={() => onSell(item.id)} variant="secondary">Sell</Button>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
