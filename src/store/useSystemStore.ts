"use client";

import { create } from "zustand";

export type SystemEventType =
  | "LEVEL_UP"
  | "RANK_UP"
  | "QUEST_COMPLETE"
  | "HABIT_STREAK"
  | "ACHIEVEMENT"
  | "WORKOUT_COMPLETE"
  | "NEW_SKILL";

export interface SystemEvent {
  id: string;
  type: SystemEventType;
  title: string;
  subtitle?: string;
  xpGained?: number;
  icon?: string;
  timestamp: number;
}

interface SystemStore {
  events: SystemEvent[];
  currentEvent: SystemEvent | null;
  isShowingOverlay: boolean;

  triggerEvent: (event: Omit<SystemEvent, "id" | "timestamp">) => void;
  dismissEvent: () => void;
  clearEvents: () => void;
}

let eventId = 0;

export const useSystemStore = create<SystemStore>((set, get) => ({
  events: [],
  currentEvent: null,
  isShowingOverlay: false,

  triggerEvent: (event) => {
    const newEvent: SystemEvent = {
      ...event,
      id: String(++eventId),
      timestamp: Date.now(),
    };

    set((state) => ({
      events: [...state.events, newEvent],
      currentEvent: state.currentEvent ? state.currentEvent : newEvent,
      isShowingOverlay: !state.currentEvent,
    }));
  },

  dismissEvent: () => {
    set((state) => {
      const remaining = state.events.slice(1);
      return {
        events: remaining,
        currentEvent: remaining[0] ?? null,
        isShowingOverlay: remaining.length > 0,
      };
    });
  },

  clearEvents: () =>
    set({ events: [], currentEvent: null, isShowingOverlay: false }),
}));
