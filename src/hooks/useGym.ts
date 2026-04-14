"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axios from "axios";
import type { Workout, Exercise, WorkoutSet } from "@/types";
import { useSystemStore } from "@/store/useSystemStore";
import { usePlayerStore } from "@/store/usePlayerStore";

export function useWorkouts() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const triggerEvent = useSystemStore((s) => s.triggerEvent);
  const addXP = usePlayerStore((s) => s.addXP);

  const query = useQuery({
    queryKey: ["workouts"],
    queryFn: async () => {
      const { data } = await axios.get<Workout[]>("/api/gym");
      return data;
    },
    enabled: !!session,
  });

  const createWorkoutMutation = useMutation({
    mutationFn: async (name: string) => {
      const { data } = await axios.post<Workout>("/api/gym", { name });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workouts"] });
    },
  });

  const completeWorkoutMutation = useMutation({
    mutationFn: async ({
      workoutId,
      duration,
    }: {
      workoutId: string;
      duration: number;
    }) => {
      const { data } = await axios.post<{
        workout: Workout;
        xpEarned: number;
      }>(`/api/gym/${workoutId}/complete`, { duration });
      return data;
    },
    onSuccess: (data) => {
      addXP(data.xpEarned);
      queryClient.invalidateQueries({ queryKey: ["workouts"] });
      queryClient.invalidateQueries({ queryKey: ["player"] });

      triggerEvent({
        type: "WORKOUT_COMPLETE",
        title: "Workout Complete!",
        subtitle: data.workout.name,
        xpGained: data.xpEarned,
        icon: "🏋️",
      });
    },
  });

  return {
    workouts: query.data ?? [],
    isLoading: query.isLoading,
    createWorkout: createWorkoutMutation.mutateAsync,
    isCreating: createWorkoutMutation.isPending,
    completeWorkout: completeWorkoutMutation.mutate,
    isCompleting: completeWorkoutMutation.isPending,
  };
}

export function useExercises() {
  const { data: session } = useSession();

  const query = useQuery({
    queryKey: ["exercises"],
    queryFn: async () => {
      const { data } = await axios.get<Exercise[]>("/api/exercises");
      return data;
    },
    enabled: !!session,
    staleTime: 10 * 60 * 1000, // 10 minutes - exercises don't change often
  });

  return {
    exercises: query.data ?? [],
    isLoading: query.isLoading,
  };
}

export function useWorkout(workoutId: string | null) {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["workout", workoutId],
    queryFn: async () => {
      const { data } = await axios.get<Workout>(`/api/gym/${workoutId}`);
      return data;
    },
    enabled: !!session && !!workoutId,
  });

  const addExerciseMutation = useMutation({
    mutationFn: async (exerciseId: string) => {
      const { data } = await axios.post(`/api/gym/${workoutId}/exercises`, {
        exerciseId,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workout", workoutId] });
    },
  });

  const addSetMutation = useMutation({
    mutationFn: async ({
      workoutExerciseId,
      set,
    }: {
      workoutExerciseId: string;
      set: Partial<WorkoutSet>;
    }) => {
      const { data } = await axios.post(
        `/api/gym/${workoutId}/exercises/${workoutExerciseId}/sets`,
        set
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workout", workoutId] });
    },
  });

  const deleteSetMutation = useMutation({
    mutationFn: async ({
      workoutExerciseId,
      setId,
    }: {
      workoutExerciseId: string;
      setId: string;
    }) => {
      await axios.delete(
        `/api/gym/${workoutId}/exercises/${workoutExerciseId}/sets/${setId}`
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workout", workoutId] });
    },
  });

  return {
    workout: query.data,
    isLoading: query.isLoading,
    addExercise: addExerciseMutation.mutateAsync,
    addSet: addSetMutation.mutateAsync,
    deleteSet: deleteSetMutation.mutate,
    isAddingExercise: addExerciseMutation.isPending,
  };
}
