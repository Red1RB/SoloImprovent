"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axios from "axios";
import type { Quest, QuestType, QuestDifficulty } from "@/types";
import { useSystemStore } from "@/store/useSystemStore";
import { usePlayerStore } from "@/store/usePlayerStore";

export function useQuests(type?: QuestType) {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const triggerEvent = useSystemStore((s) => s.triggerEvent);
  const addXP = usePlayerStore((s) => s.addXP);

  const query = useQuery({
    queryKey: ["quests", type],
    queryFn: async () => {
      const params = type ? `?type=${type}` : "";
      const { data } = await axios.get<Quest[]>(`/api/quests${params}`);
      return data;
    },
    enabled: !!session,
  });

  const completeMutation = useMutation({
    mutationFn: async (questId: string) => {
      const { data } = await axios.post<{
        quest: Quest;
        xpGained: number;
        levelUpEvent?: { oldLevel: number; newLevel: number };
      }>(`/api/quests/${questId}/complete`);
      return data;
    },
    onSuccess: (data) => {
      // Optimistic XP update
      const levelUpEvent = addXP(data.xpGained);

      // Invalidate queries
      queryClient.invalidateQueries({ queryKey: ["quests"] });
      queryClient.invalidateQueries({ queryKey: ["player"] });

      // Trigger system overlay
      triggerEvent({
        type: "QUEST_COMPLETE",
        title: data.quest.title,
        subtitle: data.quest.description ?? undefined,
        xpGained: data.xpGained,
      });

      // Check for level up
      if (levelUpEvent) {
        setTimeout(() => {
          triggerEvent({
            type: levelUpEvent.newRank ? "RANK_UP" : "LEVEL_UP",
            title: levelUpEvent.newRank
              ? `You are now ${levelUpEvent.newRank}-Rank!`
              : `Level ${levelUpEvent.newLevel}!`,
            subtitle: levelUpEvent.newRank
              ? `Rank advanced from ${levelUpEvent.oldRank} → ${levelUpEvent.newRank}`
              : `You reached level ${levelUpEvent.newLevel}`,
          });
        }, 2500);
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: async (quest: {
      title: string;
      description?: string;
      type: QuestType;
      difficulty: QuestDifficulty;
      targetCount?: number;
      dueDate?: string;
    }) => {
      const { data } = await axios.post<Quest>("/api/quests", quest);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quests"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (questId: string) => {
      await axios.delete(`/api/quests/${questId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quests"] });
    },
  });

  const incrementMutation = useMutation({
    mutationFn: async (questId: string) => {
      const { data } = await axios.post<Quest>(`/api/quests/${questId}/increment`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quests"] });
    },
  });

  return {
    quests: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    completeQuest: completeMutation.mutate,
    isCompleting: completeMutation.isPending,
    createQuest: createMutation.mutate,
    isCreating: createMutation.isPending,
    deleteQuest: deleteMutation.mutate,
    incrementQuest: incrementMutation.mutate,
  };
}
