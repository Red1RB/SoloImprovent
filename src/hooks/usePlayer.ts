"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axios from "axios";
import type { Player, StatKey } from "@/types";
import { usePlayerStore } from "@/store/usePlayerStore";
import { useEffect } from "react";

export function usePlayer() {
  const { data: session } = useSession();
  const { setPlayer, player: cachedPlayer } = usePlayerStore();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["player"],
    queryFn: async () => {
      const { data } = await axios.get<Player>("/api/player");
      return data;
    },
    enabled: !!session,
  });

  // Sync to store
  useEffect(() => {
    if (query.data) {
      setPlayer(query.data);
    }
  }, [query.data, setPlayer]);

  const updateStatsMutation = useMutation({
    mutationFn: async (updates: Partial<Record<StatKey, number>>) => {
      const { data } = await axios.patch<Player>("/api/player", { stats: updates });
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["player"], data);
      setPlayer(data);
    },
  });

  return {
    player: query.data ?? cachedPlayer,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    updateStats: updateStatsMutation.mutate,
  };
}
