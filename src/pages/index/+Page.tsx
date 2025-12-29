import { useEffect, useState, ReactNode } from 'react';
import { useGameStore } from '@lib/store';
import { LinkButton } from '@/components/ui/Link';
import { Render } from '@/components/ui/Render';

interface ContainerProps {
  children: ReactNode;
}

export default function Page() {
  const character = useGameStore((state) => state.character);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 50);
    return () => clearTimeout(timeout);
  }, []);

  const headingClasses = 'text-5xl mb-6'

  if (isLoading) {
    return (
      <> 
        <Container>
          <h1 className={headingClasses}>Idle Dawn</h1>
          <div>Loading...</div>
        </Container>
      </> 
    );
  }

  return (
      <>
        <Container>
          <h1 className={headingClasses}>Welcome</h1>
          <div>
            {character ? (
            <LinkButton href="/village">Enter</LinkButton>
            ) : (
            <LinkButton href="/character-creation">New Game</LinkButton>
            )}
          </div>
        </Container>
      </>
  );
}

function Container({ children }: ContainerProps) {
  return(
    <>
    <div className='grid place-items-center min-h-svh text-center bg-gradient-to-r from-blue-400 via-transparent to-blue-50'>
      <div>
        {children}
      </div>
    </div>
    </>
  );
}