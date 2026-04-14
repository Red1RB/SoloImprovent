"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Player, Quest, Habit } from "@/types";
import { getRankForLevel, getXPForLevel } from "@/lib/xp";

interface LevelUpEvent {
  oldLevel: number;
  newLevel: number;
  oldRank?: string;
  newRank?: string;
}

interface PlayerStore {
  player: Player | null;
  isLoading: boolean;
  error: string | null;

  setPlayer: (player: Player) => void;
  updatePlayer: (updates: Partial<Player>) => void;
  clearPlayer: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // XP & Level actions (local optimistic updates)
  addXP: (amount: number) => LevelUpEvent | null;
}

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      player: null,
      isLoading: false,
      error: null,

      setPlayer: (player) => set({ player }),
      updatePlayer: (updates) =>
        set((state) => ({
          player: state.player ? { ...state.player, ...updates } : null,
        })),
      clearPlayer: () => set({ player: null }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      addXP: (amount) => {
        const { player } = get();
        if (!player) return null;

        const newCurrentXP = player.currentXP + amount;
        const newTotalXP = player.totalXP + amount;
        const xpNeeded = getXPForLevel(player.level);

        let newLevel = player.level;
        let newXP = newCurrentXP;
        let levelUpEvent: LevelUpEvent | null = null;

        // Check for level up
        while (newXP >= getXPForLevel(newLevel)) {
          newXP -= getXPForLevel(newLevel);
          newLevel += 1;
        }

        if (newLevel > player.level) {
          const oldRank = getRankForLevel(player.level);
          const newRank = getRankForLevel(newLevel);
          levelUpEvent = {
            oldLevel: player.level,
            newLevel,
            oldRank: oldRank !== newRank ? oldRank : undefined,
            newRank: oldRank !== newRank ? newRank : undefined,
          };
        }

        set((state) => ({
          player: state.player
            ? {
                ...state.player,
                currentXP: newXP,
                totalXP: newTotalXP,
                level: newLevel,
                rank: getRankForLevel(newLevel),
              }
            : null,
        }));

        return levelUpEvent;
      },
    }),
    {
      name: "solo-player-store",
      partialize: (state) => ({ player: state.player }),
    }
  )
);
