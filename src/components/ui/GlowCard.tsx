"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlowCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  glowColor?: "purple" | "blue" | "gold" | "green" | "red" | "none";
  hoverable?: boolean;
  className?: string;
  innerClassName?: string;
  noPadding?: boolean;
}

const glowMap = {
  purple: "hover:shadow-glow-md border-void-600/30 hover:border-void-500/50",
  blue: "hover:shadow-glow-blue border-neon-blue/20 hover:border-neon-blue/40",
  gold: "hover:shadow-glow-gold border-neon-gold/20 hover:border-neon-gold/40",
  green: "hover:shadow-glow-green border-neon-green/20 hover:border-neon-green/40",
  red: "hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] border-red-500/20 hover:border-red-500/40",
  none: "border-white/5",
};

export function GlowCard({
  children,
  glowColor = "purple",
  hoverable = true,
  className,
  innerClassName,
  noPadding = false,
  ...props
}: GlowCardProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-2xl border bg-shadow-card backdrop-blur-sm shadow-card",
        "transition-all duration-300",
        hoverable && glowMap[glowColor],
        !noPadding && "p-4",
        className
      )}
      {...props}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-card opacity-50 pointer-events-none" />

      <div className={cn("relative z-10", innerClassName)}>{children}</div>
    </motion.div>
  );
}
