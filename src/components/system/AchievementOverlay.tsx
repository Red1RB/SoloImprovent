"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { SystemEvent } from "@/store/useSystemStore";
import { Particles } from "./Particles";

interface AchievementOverlayProps {
  event: SystemEvent;
  onDismiss: () => void;
}

export function AchievementOverlay({ event, onDismiss }: AchievementOverlayProps) {
  return (
    <div
      className="relative z-10 flex flex-col items-center gap-5 px-6 w-full max-w-sm mx-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <Particles count={25} color="#ffd700" />

      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <span className="font-mono text-xs tracking-[0.4em] text-amber-500/70">
          ━━ ACHIEVEMENT UNLOCKED ━━
        </span>
      </motion.div>

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 150, damping: 10 }}
        className="relative"
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-5xl"
          style={{
            background: "radial-gradient(circle, rgba(255,215,0,0.3) 0%, rgba(255,215,0,0) 70%)",
            boxShadow: "0 0 40px rgba(255,215,0,0.6), 0 0 80px rgba(255,215,0,0.2)",
          }}
        >
          {event.icon ?? "🏆"}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <div
          className="text-3xl font-display font-black tracking-wider"
          style={{ color: "#ffd700", textShadow: "0 0 20px rgba(255,215,0,0.8)" }}
        >
          {event.title}
        </div>
        {event.subtitle && (
          <div className="text-gray-400 text-sm mt-2">{event.subtitle}</div>
        )}
      </motion.div>

      <motion.button
        className="px-8 py-3 rounded-xl font-mono text-sm tracking-widest border border-amber-500/40 text-amber-400 bg-amber-900/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        whileTap={{ scale: 0.97 }}
        onClick={onDismiss}
      >
        [ CLAIM ]
      </motion.button>
    </div>
  );
}
