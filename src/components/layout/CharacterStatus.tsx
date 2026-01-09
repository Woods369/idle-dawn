import type { Character } from "@/types/character";
import { StaminaBar } from "../game/StaminaBar";
import { ExpBar } from "../game/ExpBar";

interface CharacterStatusProps {
    character: Character;
}

export function CharacterStatus({ character }: CharacterStatusProps) {
    return(
        // <div className="fixed top-0 left-0 right-0 z-40 bg-bg-secondary flex justify-between">
        <div className="top-0 left-0 right-0 z-40 bg-bg-secondary flex justify-between">
            <div className="flex items-center gap-1">
                <div className="text-sm py-2 px-1 bg-yellow-500 text-black">
                    {character.lvl}
                </div>
                    <a className="text-sm font-cinzel font-bold" href="/character">{ character.name }</a>
            </div>
            <div className="flex gap-2 py-2 pr-2">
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
    )
}