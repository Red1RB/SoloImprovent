"use client";

import { useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSystemStore } from "@/store/useSystemStore";
import { LevelUpOverlay } from "./LevelUpOverlay";
import { QuestCompleteOverlay } from "./QuestCompleteOverlay";
import { AchievementOverlay } from "./AchievementOverlay";
import { GenericSystemOverlay } from "./GenericSystemOverlay";

export function SystemOverlay() {
  const { currentEvent, isShowingOverlay, dismissEvent } = useSystemStore();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        dismissEvent();
      }
    },
    [dismissEvent]
  );

  useEffect(() => {
    if (isShowingOverlay) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isShowingOverlay, handleKeyDown]);

  if (!currentEvent) return null;

  return (
    <AnimatePresence mode="wait">
      {isShowingOverlay && (
        <motion.div
          key={currentEvent.id}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={dismissEvent}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Event-specific overlay */}
          {currentEvent.type === "LEVEL_UP" || currentEvent.type === "RANK_UP" ? (
            <LevelUpOverlay event={currentEvent} onDismiss={dismissEvent} />
          ) : currentEvent.type === "QUEST_COMPLETE" ? (
            <QuestCompleteOverlay event={currentEvent} onDismiss={dismissEvent} />
          ) : currentEvent.type === "ACHIEVEMENT" ? (
            <AchievementOverlay event={currentEvent} onDismiss={dismissEvent} />
          ) : (
            <GenericSystemOverlay event={currentEvent} onDismiss={dismissEvent} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
