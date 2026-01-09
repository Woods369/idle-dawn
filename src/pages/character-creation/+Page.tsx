import { useState, ReactNode } from 'react';
import { navigate } from 'vike/client/router';
import { useGameStore } from '@lib/store';
import { CharacterClass } from '@/types/character';
import { Button } from '@components/ui/Button';
import { Render } from '@/components/ui/Render';

export default function Page() {
  const mainHero = useGameStore((state) => state.mainHero);

  if (mainHero) {
    navigate('/village');
  }
  
  const [name, setName] = useState('');
  const [charClass, setCharClass] = useState<CharacterClass>(
    Object.values(CharacterClass)[0]
  );

  interface ContainerProps {
    children: ReactNode;
  }

  const handleCreate = () => {
    if (!name.trim()) return;
    useGameStore.getState().createCharacter(name, charClass);
    navigate('/village');
  };

  const labelClass = 'text-xl';

  return (
    <Render>
      <Container>
        <h1 className="text-2xl mb-4">Create Character</h1>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>What do your foes call you?</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-900 border border-gray-700 px-2 py-1 block mx-auto mt-2"
              placeholder="Enter character name"
            />
          </div>
          <div>
            <label className={labelClass}>What suits you best?</label>
            <div className="space-y-1 mx-auto mt-3">
              {Object.values(CharacterClass).map((cls) => (
                <label key={cls} className="block text-xl flex gap-4 items-center justify-center">
                  <input 
                    type="radio" 
                    name="class"
                    checked={cls === charClass}
                    value={cls}
                    onChange={() => setCharClass(cls)}
                  /> 
                  <span>{cls}</span>
                </label>
              ))}
            </div>
          </div>
          <Button onClick={handleCreate} disabled={!name.trim()}>
            Create
          </Button>
        </div>
      </Container>
    </Render>
  );
}

function Container({ children }: { children: ReactNode }) {
  return(
    <>
    <div className='grid place-items-center min-h-svh text-center bg-gradient-to-r from-blue-400 via-transparent to-blue-50 text-center'>
      <div>
        {children}
      </div>
    </div>
    </>
  );
}