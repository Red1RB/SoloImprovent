"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Zap, Plus } from "lucide-react";
import type { Quest } from "@/types";
import { RANK_CONFIG } from "@/types";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/format";

interface QuestCardProps {
  quest: Quest;
  onComplete?: () => void;
  onIncrement?: () => void;
  onDelete?: () => void;
}

const difficultyColors = {
  E: { text: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/20" },
  D: { text: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
  C: { text: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
  B: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/20" },
  A: { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" },
  S: { text: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
};

const typeIcons = {
  DAILY: "⚡",
  WEEKLY: "📅",
  CUSTOM: "🎯",
  SPECIAL: "⭐",
};

export function QuestCard({ quest, onComplete, onIncrement, onDelete }: QuestCardProps) {
  const isCompleted = quest.status === "COMPLETED";
  const isMultiStep = quest.targetCount > 1;
  const progress = isMultiStep
    ? (quest.currentCount / quest.targetCount) * 100
    : 0;
  const colors = difficultyColors[quest.difficulty];

  return (
    <motion.div
      className={cn(
        "relative rounded-2xl border p-4 transition-all duration-300",
        isCompleted
          ? "border-green-500/20 bg-green-950/20"
          : "border-white/5 bg-shadow-card hover:border-void-600/30"
      )}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Glow for completed */}
      {isCompleted && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: "inset 0 0 30px rgba(34,197,94,0.05)" }}
        />
      )}

      <div className="flex items-start gap-3">
        {/* Icon + type */}
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0",
            isCompleted ? "bg-green-500/15" : "bg-void-900/60"
          )}
        >
          {isCompleted ? (
            <CheckCircle2 size={24} className="text-green-400" />
          ) : (
            typeIcons[quest.type]
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4
              className={cn(
                "font-semibold text-sm leading-tight",
                isCompleted ? "text-gray-400 line-through" : "text-white"
              )}
            >
              {quest.title}
            </h4>
            {/* Difficulty badge */}
            <span
              className={cn(
                "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 border",
                colors.text,
                colors.bg,
                colors.border
              )}
            >
              {quest.difficulty}
            </span>
          </div>

          {quest.description && (
            <p className="text-xs text-gray-500 mb-2 leading-snug">{quest.description}</p>
          )}

          {/* Multi-step progress bar */}
          {isMultiStep && (
            <div className="mb-2">
              <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1">
                <span>Progress</span>
                <span>
                  {quest.currentCount}/{quest.targetCount}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-void-950/80 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-xp"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* XP reward */}
              <div className="flex items-center gap-1">
                <Zap size={10} className="text-yellow-400" />
                <span className="text-[10px] font-mono text-yellow-400">
                  {quest.xpReward} XP
                </span>
              </div>
              {/* Due date */}
              {quest.dueDate && !isCompleted && (
                <div className="flex items-center gap-1">
                  <Clock size={10} className="text-gray-500" />
                  <span className="text-[10px] font-mono text-gray-500">
                    Due {formatDate(quest.dueDate)}
                  </span>
                </div>
              )}
            </div>

            {/* Actions */}
            {!isCompleted && (
              <div className="flex gap-2">
                {isMultiStep && quest.currentCount < quest.targetCount && (
                  <motion.button
                    onClick={onIncrement}
                    className="w-8 h-8 rounded-lg bg-void-800/60 border border-void-600/30 flex items-center justify-center"
                    whileTap={{ scale: 0.92 }}
                    aria-label="Increment progress"
                  >
                    <Plus size={14} className="text-void-300" />
                  </motion.button>
                )}
                {(!isMultiStep || quest.currentCount >= quest.targetCount) && (
                  <motion.button
                    onClick={onComplete}
                    className="px-3 py-1.5 rounded-lg bg-void-700/60 border border-void-500/40 text-xs font-semibold text-void-200"
                    whileTap={{ scale: 0.95 }}
                    style={{
                      boxShadow: "0 0 10px rgba(121,32,255,0.2)",
                    }}
                  >
                    Complete
                  </motion.button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
