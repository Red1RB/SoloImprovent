"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import type { Habit } from "@/types";
import { cn } from "@/utils/cn";
import { formatStreak } from "@/utils/format";

interface HabitRowProps {
  habit: Habit;
  onComplete?: () => void;
  isLast?: boolean;
}

export function HabitRow({ habit, onComplete, isLast }: HabitRowProps) {
  const isCompleted = habit.completedToday;

  return (
    <motion.div
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 transition-all duration-200",
        !isLast && "border-b border-white/5"
      )}
      layout
    >
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 transition-all duration-300"
        style={{
          background: isCompleted
            ? `${habit.color}22`
            : "rgba(255,255,255,0.04)",
          boxShadow: isCompleted ? `0 0 12px ${habit.color}44` : "none",
          border: `1.5px solid ${isCompleted ? habit.color + "44" : "rgba(255,255,255,0.06)"}`,
        }}
      >
        {habit.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "text-sm font-medium truncate",
              isCompleted ? "text-gray-400 line-through" : "text-white"
            )}
          >
            {habit.name}
          </span>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-1 mt-0.5">
          <Flame
            size={11}
            className={habit.streak >= 3 ? "text-orange-400" : "text-gray-600"}
          />
          <span
            className={cn(
              "text-[10px] font-mono",
              habit.streak >= 3 ? "text-orange-400" : "text-gray-600"
            )}
          >
            {formatStreak(habit.streak)}
          </span>
          <span className="text-[10px] text-gray-600 font-mono ml-1">
            +{habit.xpReward} XP
          </span>
        </div>
      </div>

      {/* Complete button */}
      <motion.button
        onClick={isCompleted ? undefined : onComplete}
        disabled={isCompleted}
        className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
          isCompleted
            ? "bg-transparent border-2 cursor-default"
            : "border-2 active:scale-90"
        )}
        style={
          isCompleted
            ? {
                borderColor: habit.color + "60",
                boxShadow: `0 0 10px ${habit.color}30`,
              }
            : {
                borderColor: "rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
              }
        }
        whileTap={isCompleted ? {} : { scale: 0.88 }}
        aria-label={isCompleted ? "Completed" : "Complete habit"}
      >
        {isCompleted ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="text-base"
            style={{ color: habit.color }}
          >
            ✓
          </motion.div>
        ) : (
          <div className="w-4 h-4 rounded-full border-2 border-gray-600" />
        )}
      </motion.button>
    </motion.div>
  );
}
