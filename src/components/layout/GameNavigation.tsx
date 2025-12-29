import { Link } from '@components/ui/Link';
import { useGameStore } from '@lib/store';


import { Wheat, Mountain, Bean, Trees } from 'lucide-react'; 

export function GameNavigation() {
  const character = useGameStore((state) => state.character);
  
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
              <div><Trees className='text-wood' size={12} />{character.resources.wood}</div>
              <div><Mountain className='text-stone' size={12} />{character.resources.stone}</div>
              <div><Bean className='text-silver-500' size={12} />{character.resources.ore}</div>
              <div><Wheat className='text-green-400' size={12} /> {character.resources.food}</div>
            </div>
          )}
        </div>
    </nav>
  );
}
