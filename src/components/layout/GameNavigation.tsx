import { Link } from '@components/ui/Link';
import { useGameStore } from '@lib/store';
import { Settlement } from '@/types/settlement';

import { Wheat, Mountain, Bean, Trees, Coins } from 'lucide-react'; 

export function GameNavigation() {
  const character = useGameStore((state) => state.mainHero);
  const settlement = useGameStore((state) => state.settlement)
  
  return (
    // <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary">
      <nav className="left-0 right-0 z-50 bg-bg-secondary">
        <div className="grid grid-cols-3 items-center justify-between p-2">
          <div className="col-span-2 flex items-center gap-6 justify-center w-full">
            <div className="flex gap-4">
              <Link href="/village" > Village </Link>
              <Link href="/character" > Character </Link>
              <Link href="/adventure" > Adventure </Link>
            </div>
          </div>
          
          {/* Right side - Resources */}
          {character && (
            <div className="flex text-xs justify-center gap-3 text-center">
              <div><Coins/> {settlement.treasury}</div>
              <div><Trees className='text-wood' size={12} />{settlement.resources.wood}</div>
              <div><Mountain className='text-stone' size={12} />{settlement.resources.stone}</div>
              <div><Bean className='text-silver-500' size={12} />{settlement.resources.ore}</div>
              <div><Wheat className='text-green-400' size={12} /> {settlement.resources.food}</div>
            </div>
          )}
        </div>
    </nav>
  );
}
