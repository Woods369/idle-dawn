import { useEffect } from 'react';
import { useGameStore } from '@lib/store';
import { Render } from '@/components/ui/Render';
import { useGameLoop } from '@/hooks/useGameLoop';
import '../styles/global.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  const isInitialized = useGameStore((state) => state.isInitialized);

  useEffect(() => {
    useGameStore.getState().initializeFromSave();
  }, []);

  useGameLoop(isInitialized);

  return (
    <Render>
      {children}
    </Render>
  );
}