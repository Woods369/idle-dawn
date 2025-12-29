import { ReactNode, useEffect } from 'react';

import { useGameStore } from '@/lib/store';
import { loadGame } from '@/lib/persistence/save';

import { GameNavigation } from '@components/layout/GameNavigation';
import { CharacterStatus } from '@/components/layout/CharacterStatus';

interface RenderProps {
  children: ReactNode;
}

export function Render({ children }: RenderProps) {
  const character = useGameStore((state) => state.character);

  useEffect(() => {
    const saved = loadGame();
    if(saved?.character) {
      console.group('Saved Character');
        console.info(saved.character);
      console.groupEnd();
    }
  })


  return(
    <>
      <div className="game">
        {character && ( <CharacterStatus character={character}/> )}
          <div className='overflow-scroll backdrop-blur-sm'>{children}</div>
        {character && ( <GameNavigation /> )}
      </div>
    </>
  );
}
