"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { getXPProgress, getXPForLevel } from "@/lib/xp";
import { formatXP as fmt } from "@/utils/format";

interface XPBarProps {
  currentXP: number;
  level: number;
  className?: string;
  showLabels?: boolean;
  showLevel?: boolean;
  compact?: boolean;
}

export function XPBar({
  currentXP,
  level,
  className,
  showLabels = true,
  showLevel = false,
  compact = false,
}: XPBarProps) {
  const neededXP = getXPForLevel(level);
  const progress = getXPProgress(currentXP, level);

  return (
    <div className={cn("w-full", className)}>
      {showLabels && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-void-300 font-mono">
            XP {fmt(currentXP)} / {fmt(neededXP)}
          </span>
          <span className="text-xs text-void-300 font-mono">{progress}%</span>
        </div>
      )}

      {/* XP Bar Track */}
      <div
        className={cn(
          "relative w-full rounded-full overflow-hidden bg-void-950/80 border border-void-700/30",
          compact ? "h-1.5" : "h-3"
        )}
      >
        {/* Shimmer effect */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2s linear infinite",
          }}
        />

        {/* Fill */}
        <motion.div
          className={cn(
            "h-full rounded-full bg-gradient-xp relative",
            !compact && "shadow-[0_0_10px_rgba(121,32,255,0.8)]"
          )}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {/* Glow tip */}
          {!compact && (
            <div className="absolute right-0 top-0 bottom-0 w-2 bg-neon-blue rounded-full shadow-[0_0_8px_rgba(0,212,255,1)]" />
          )}
        </motion.div>
      </div>
    </div>
  );
}
