"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

const variantMap = {
  primary:
    "bg-gradient-to-r from-void-600 to-void-500 text-white border border-void-400/30 shadow-glow-sm hover:shadow-glow-md",
  secondary:
    "bg-white/5 text-gray-200 border border-white/10 hover:bg-white/10 hover:border-white/20",
  ghost:
    "bg-transparent text-gray-300 border border-transparent hover:bg-white/5 hover:border-white/10",
  danger:
    "bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/30 hover:border-red-500/50",
  success:
    "bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30 hover:border-green-500/50",
};

const sizeMap = {
  sm: "px-3 py-2 text-xs gap-1.5 min-h-[36px]",
  md: "px-4 py-2.5 text-sm gap-2 min-h-[44px]",
  lg: "px-6 py-3 text-base gap-2.5 min-h-[52px]",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  iconPosition = "left",
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      className={cn(
        "relative inline-flex items-center justify-center rounded-xl font-semibold",
        "transition-all duration-200 select-none",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "active:scale-[0.97]",
        variantMap[variant],
        sizeMap[size],
        fullWidth && "w-full",
        className
      )}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Spinner />
          <span className="opacity-70">Loading...</span>
        </>
      ) : (
        <>
          {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
          {children}
          {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
        </>
      )}
    </motion.button>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin w-4 h-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
