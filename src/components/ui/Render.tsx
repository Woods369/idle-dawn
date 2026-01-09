import { ReactNode, useEffect } from 'react';

import { usePageContext } from 'vike-react/usePageContext';

import { useGameStore } from '@/lib/store';
import { loadGame } from '@/lib/persistence/save';

import { GameNavigation } from '@components/layout/GameNavigation';
import { CharacterStatus } from '@/components/layout/CharacterStatus';

interface RenderProps {
  children: ReactNode;
}

export function Render({ children }: RenderProps) {
  const mainHero = useGameStore((state) => state.mainHero);
  const pageContext = usePageContext();
  const isIndexPage = pageContext.urlPathname === '/';
  const shouldShowGameUI = mainHero && !isIndexPage;
  const debug = false;

  useEffect(() => {
    const saved = loadGame();
    if (saved?.mainHero && debug) {
      console.group('Saved Character');
        console.info(saved.mainHero);
      console.groupEnd();
    }
  })


  return(
    <>
      <div className="game">
        {shouldShowGameUI && ( <CharacterStatus character={mainHero}/> )}
          <div className='overflow-y-scroll backdrop-blur-sm'>{children}</div>
        {shouldShowGameUI && ( <GameNavigation /> )}
      </div>
    </>
  );
}
