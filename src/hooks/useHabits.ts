"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axios from "axios";
import type { Habit, StatKey } from "@/types";
import { useSystemStore } from "@/store/useSystemStore";
import { usePlayerStore } from "@/store/usePlayerStore";
import { getStreakMultiplier } from "@/lib/xp";

export function useHabits() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const triggerEvent = useSystemStore((s) => s.triggerEvent);
  const addXP = usePlayerStore((s) => s.addXP);

  const query = useQuery({
    queryKey: ["habits"],
    queryFn: async () => {
      const { data } = await axios.get<Habit[]>("/api/habits");
      return data;
    },
    enabled: !!session,
  });

  const completeMutation = useMutation({
    mutationFn: async (habitId: string) => {
      const { data } = await axios.post<{
        habit: Habit;
        xpGained: number;
        streakBonus: boolean;
      }>(`/api/habits/${habitId}/complete`);
      return data;
    },
    onMutate: async (habitId) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ["habits"] });
      const previous = queryClient.getQueryData<Habit[]>(["habits"]);

      queryClient.setQueryData<Habit[]>(["habits"], (old) =>
        old?.map((h) =>
          h.id === habitId ? { ...h, completedToday: true } : h
        )
      );

      return { previous };
    },
    onSuccess: (data) => {
      addXP(data.xpGained);
      queryClient.invalidateQueries({ queryKey: ["habits"] });
      queryClient.invalidateQueries({ queryKey: ["player"] });

      // Streak milestone notifications
      const { streak } = data.habit;
      if (streak === 3 || streak === 7 || streak === 14 || streak === 30 || streak === 100) {
        triggerEvent({
          type: "HABIT_STREAK",
          title: `${streak}-Day Streak!`,
          subtitle: `${data.habit.name} • Keep it up, Hunter!`,
          xpGained: data.xpGained,
          icon: "🔥",
        });
      }
    },
    onError: (_, __, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["habits"], context.previous);
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: async (habit: {
      name: string;
      description?: string;
      icon?: string;
      color?: string;
      xpReward?: number;
      statTarget?: StatKey;
    }) => {
      const { data } = await axios.post<Habit>("/api/habits", habit);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (habitId: string) => {
      await axios.delete(`/api/habits/${habitId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  return {
    habits: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    completeHabit: completeMutation.mutate,
    isCompleting: completeMutation.isPending,
    createHabit: createMutation.mutate,
    isCreating: createMutation.isPending,
    deleteHabit: deleteMutation.mutate,
  };
}
