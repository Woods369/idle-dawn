import type { StateCreator } from 'zustand';
import type { GameState } from '@/types/game';

export const settlementSlice: StateCreator<GameState, [], [], any> = (set, get) => ({
    addToTreasury: (amount: number) => {
    if (amount <= 0) return;
        set((state) => ({
            settlement: {
            ...state.settlement,
            treasury: state.settlement.treasury + amount,
            },
        }));
    },

    removeFromTreasury: (amount: number) => {
    const { settlement } = get();
    if (amount <= 0 || settlement.treasury < amount) return false;

    set({
        settlement: {
        ...settlement,
        treasury: settlement.treasury - amount,
        },
    });
    return true;
    },
});