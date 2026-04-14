"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SystemEvent } from "@/store/useSystemStore";
import { Particles } from "./Particles";

interface QuestCompleteOverlayProps {
  event: SystemEvent;
  onDismiss: () => void;
}

export function QuestCompleteOverlay({ event, onDismiss }: QuestCompleteOverlayProps) {
  return (
    <div
      className="relative z-10 flex flex-col items-center gap-5 px-6 w-full max-w-sm mx-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <Particles count={20} color="#7920ff" />

      {/* Header text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <span className="font-mono text-xs tracking-[0.4em] text-void-400">
          ━━ SYSTEM NOTIFICATION ━━
        </span>
      </motion.div>

      {/* Check icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 12 }}
        className="relative"
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: "radial-gradient(circle, rgba(121,32,255,0.4) 0%, rgba(121,32,255,0) 70%)",
            boxShadow: "0 0 40px rgba(121,32,255,0.6)",
          }}
        >
          <CheckCircle2 size={56} className="text-void-400" strokeWidth={1.5} />
        </div>
      </motion.div>

      {/* "Quest Completed" */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <div
          className="text-4xl font-display font-black tracking-wider mb-1"
          style={{ color: "#a87aff", textShadow: "0 0 20px rgba(168,122,255,0.6)" }}
        >
          QUEST
        </div>
        <div
          className="text-4xl font-display font-black tracking-wider"
          style={{ color: "#00d4ff", textShadow: "0 0 20px rgba(0,212,255,0.6)" }}
        >
          COMPLETED
        </div>
      </motion.div>

      {/* Quest details card */}
      <motion.div
        className="w-full rounded-2xl border border-void-500/30 bg-void-950/60 backdrop-blur-sm p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        style={{ boxShadow: "0 0 20px rgba(121,32,255,0.2)" }}
      >
        <div className="text-center mb-3">
          <div className="text-white font-semibold text-base">{event.title}</div>
          {event.subtitle && (
            <div className="text-gray-400 text-sm mt-1">{event.subtitle}</div>
          )}
        </div>

        {event.xpGained && (
          <div className="flex items-center justify-center gap-2 bg-void-800/50 rounded-xl py-2.5">
            <span className="text-yellow-400 font-bold text-xl">+{event.xpGained}</span>
            <span className="text-yellow-400/60 font-mono text-sm">XP</span>
          </div>
        )}
      </motion.div>

      {/* Dismiss button */}
      <motion.button
        className="px-8 py-3 rounded-xl font-mono text-sm tracking-widest border border-void-500/40 text-void-300 bg-void-900/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        whileTap={{ scale: 0.97 }}
        onClick={onDismiss}
      >
        [ CONTINUE ]
      </motion.button>
    </div>
  );
}
