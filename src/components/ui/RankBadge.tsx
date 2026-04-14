"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { RANK_CONFIG, type Rank } from "@/types";

interface RankBadgeProps {
  rank: Rank;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  showLabel?: boolean;
}

const sizeMap = {
  sm: { container: "w-8 h-8 text-sm", label: "text-xs" },
  md: { container: "w-12 h-12 text-lg", label: "text-sm" },
  lg: { container: "w-16 h-16 text-2xl", label: "text-base" },
  xl: { container: "w-24 h-24 text-4xl", label: "text-lg" },
};

export function RankBadge({
  rank,
  size = "md",
  animated = false,
  className,
  showLabel = false,
}: RankBadgeProps) {
  const config = RANK_CONFIG[rank];
  const sizes = sizeMap[size];

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <motion.div
        className={cn(
          "relative flex items-center justify-center rounded-lg font-display font-black",
          sizes.container,
          "border-2"
        )}
        style={{
          background: `linear-gradient(135deg, ${config.color}22, ${config.color}44)`,
          borderColor: config.color,
          boxShadow: `0 0 15px ${config.color}66, inset 0 0 20px ${config.color}11`,
          color: config.color,
        }}
        animate={
          animated
            ? {
                boxShadow: [
                  `0 0 10px ${config.color}44`,
                  `0 0 25px ${config.color}88`,
                  `0 0 10px ${config.color}44`,
                ],
              }
            : undefined
        }
        transition={
          animated ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined
        }
      >
        {rank}
      </motion.div>

      {showLabel && (
        <span
          className={cn("font-mono font-semibold", sizes.label)}
          style={{ color: config.color }}
        >
          {config.label}
        </span>
      )}
    </div>
  );
}
