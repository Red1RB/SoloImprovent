"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { STAT_CONFIG, type StatKey } from "@/types";

interface StatBarProps {
  stat: StatKey;
  value: number;
  maxValue?: number;
  className?: string;
  showLabel?: boolean;
  compact?: boolean;
  delay?: number;
}

export function StatBar({
  stat,
  value,
  maxValue = 100,
  className,
  showLabel = true,
  compact = false,
  delay = 0,
}: StatBarProps) {
  const config = STAT_CONFIG[stat];
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2">
            <span className="text-base">{config.icon}</span>
            <span
              className={cn(
                "font-medium",
                compact ? "text-xs text-gray-400" : "text-sm text-gray-300"
              )}
            >
              {config.label}
            </span>
          </div>
          <span
            className={cn(
              "font-mono font-bold",
              compact ? "text-xs" : "text-sm"
            )}
            style={{ color: config.color }}
          >
            {value}
          </span>
        </div>
      )}

      <div
        className={cn(
          "relative w-full rounded-full overflow-hidden bg-void-950/80 border border-white/5",
          compact ? "h-1.5" : "h-2"
        )}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${config.color}88, ${config.color})`,
            boxShadow: compact
              ? "none"
              : `0 0 8px ${config.color}66`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: delay,
          }}
        />
      </div>
    </div>
  );
}
