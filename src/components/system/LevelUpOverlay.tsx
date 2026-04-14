"use client";

import { motion } from "framer-motion";
import { SystemEvent } from "@/store/useSystemStore";
import { Particles } from "./Particles";

interface LevelUpOverlayProps {
  event: SystemEvent;
  onDismiss: () => void;
}

export function LevelUpOverlay({ event, onDismiss }: LevelUpOverlayProps) {
  const isRankUp = event.type === "RANK_UP";

  return (
    <div
      className="relative z-10 flex flex-col items-center justify-center gap-6 px-8 w-full max-w-sm mx-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <Particles count={30} color={isRankUp ? "#ffd700" : "#7920ff"} />

      {/* Scan lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-white"
            style={{ top: `${i * 14}%` }}
          />
        ))}
      </div>

      {/* System bracket top */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <div className="font-mono text-xs tracking-[0.4em] text-void-400 mb-2">
          ━━ SYSTEM ━━
        </div>
        <div className="font-mono text-xs tracking-[0.3em] text-void-300 uppercase">
          {isRankUp ? "RANK ADVANCEMENT" : "LEVEL UP"}
        </div>
      </motion.div>

      {/* Main Title */}
      <motion.div
        className="text-center relative"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.3,
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
      >
        {isRankUp ? (
          <div
            className="text-6xl font-display font-black tracking-wider"
            style={{
              color: "#ffd700",
              textShadow: "0 0 30px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.4)",
            }}
          >
            RANK UP!
          </div>
        ) : (
          <div
            className="text-6xl font-display font-black tracking-wider"
            style={{
              color: "#00d4ff",
              textShadow: "0 0 30px rgba(0,212,255,0.8), 0 0 60px rgba(0,212,255,0.4)",
            }}
          >
            LEVEL UP!
          </div>
        )}
      </motion.div>

      {/* Event detail */}
      <motion.div
        className="text-center px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-lg font-bold text-white mb-1">{event.title}</div>
        {event.subtitle && (
          <div className="text-sm text-gray-400">{event.subtitle}</div>
        )}
        {event.xpGained && (
          <div className="mt-2 text-sm font-mono text-void-300">
            +{event.xpGained} XP
          </div>
        )}
      </motion.div>

      {/* Glow ring animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.4, 0], scale: [0.5, 2, 2.5] }}
        transition={{ delay: 0.3, duration: 1.5 }}
      >
        <div
          className="w-64 h-64 rounded-full border-2"
          style={{
            borderColor: isRankUp ? "#ffd700" : "#00d4ff",
            boxShadow: `0 0 40px ${isRankUp ? "rgba(255,215,0,0.6)" : "rgba(0,212,255,0.6)"}`,
          }}
        />
      </motion.div>

      {/* Tap to continue */}
      <motion.button
        className="mt-2 px-8 py-3 rounded-xl font-mono text-sm tracking-widest border"
        style={{
          borderColor: isRankUp ? "rgba(255,215,0,0.4)" : "rgba(0,212,255,0.4)",
          color: isRankUp ? "#ffd700" : "#00d4ff",
          background: isRankUp
            ? "rgba(255,215,0,0.1)"
            : "rgba(0,212,255,0.1)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileTap={{ scale: 0.97 }}
        onClick={onDismiss}
      >
        [ TAP TO CONTINUE ]
      </motion.button>
    </div>
  );
}
