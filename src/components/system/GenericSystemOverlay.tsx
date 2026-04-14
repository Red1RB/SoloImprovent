"use client";

import { motion } from "framer-motion";
import { SystemEvent } from "@/store/useSystemStore";

interface GenericSystemOverlayProps {
  event: SystemEvent;
  onDismiss: () => void;
}

export function GenericSystemOverlay({ event, onDismiss }: GenericSystemOverlayProps) {
  return (
    <div
      className="relative z-10 flex flex-col items-center gap-5 px-6 w-full max-w-sm mx-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <span className="font-mono text-xs tracking-[0.4em] text-void-400">
          ━━ SYSTEM NOTIFICATION ━━
        </span>
      </motion.div>

      {event.icon && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-6xl"
        >
          {event.icon}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <div className="text-2xl font-bold text-white mb-2">{event.title}</div>
        {event.subtitle && (
          <div className="text-gray-400 text-sm">{event.subtitle}</div>
        )}
        {event.xpGained && (
          <div className="mt-3 text-xl font-mono text-void-300">
            +{event.xpGained} XP
          </div>
        )}
      </motion.div>

      <motion.button
        className="px-8 py-3 rounded-xl font-mono text-sm tracking-widest border border-void-500/40 text-void-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileTap={{ scale: 0.97 }}
        onClick={onDismiss}
      >
        [ OK ]
      </motion.button>
    </div>
  );
}
