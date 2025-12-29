import { useGameStore } from '@lib/store';
import { StaminaBar } from './StaminaBar';
import { ExpBar } from './ExpBar';

export function CharacterStats() {
  // Subscribe directly to character in this component
  // This way Layout doesn't re-render when character changes
  const character = useGameStore((state) => state.character);
  
  if (!character) return null;

  return (
    <div className="bg-bg-secondary rounded-lg border border-border p-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-lg font-cinzel text-primary">{character.name}</h2>
          <div className="text-xs text-secondary">
            Level {character.lvl} {character.class}
          </div>
        </div>
        <div className="text-right">
          <div className="text-gold font-bold text-sm">{character.gold} gp</div>
        </div>
      </div>
      
      <div className="space-y-1.5">
        <StaminaBar 
          current={character.currentStamina} 
          max={character.maxStamina} 
        />
        <ExpBar 
          current={character.exp} 
          required={character.expToNextLevel} 
        />
      </div>
    </div>
  );
}
