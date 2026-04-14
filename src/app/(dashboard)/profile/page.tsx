"use client";

import { motion } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
import { LogOut, Trophy, Zap, Target, Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { usePlayer } from "@/hooks/usePlayer";
import { GlowCard } from "@/components/ui/GlowCard";
import { XPBar } from "@/components/ui/XPBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { StatBar } from "@/components/ui/StatBar";
import { Button } from "@/components/ui/Button";
import { ProfileSkeleton } from "@/components/ui/LoadingSkeleton";
import type { Achievement, PlayerSkill } from "@/types";
import { STAT_CONFIG, type StatKey } from "@/types";
import { getXPForLevel } from "@/lib/xp";
import { formatRelative } from "@/utils/format";
import { cn } from "@/utils/cn";

const STATS: StatKey[] = ["strength", "discipline", "consistency", "intelligence", "health"];

const rarityConfig = {
  common: { color: "#9ca3af", label: "Common" },
  rare: { color: "#3b82f6", label: "Rare" },
  epic: { color: "#8b5cf6", label: "Epic" },
  legendary: { color: "#ffd700", label: "Legendary" },
};

export default function ProfilePage() {
  const { data: session } = useSession();
  const { player, isLoading } = usePlayer();

  const { data: achievements } = useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      const { data } = await axios.get<Achievement[]>("/api/achievements");
      return data;
    },
    enabled: !!session,
  });

  const { data: skills } = useQuery({
    queryKey: ["skills"],
    queryFn: async () => {
      const { data } = await axios.get<PlayerSkill[]>("/api/player/skills");
      return data;
    },
    enabled: !!session,
  });

  if (isLoading) {
    return (
      <div className="px-4 pt-4 pb-6 max-w-lg mx-auto">
        <ProfileSkeleton />
      </div>
    );
  }

  if (!player) return null;

  const xpNeeded = getXPForLevel(player.level);

  return (
    <div className="px-4 pt-4 pb-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-white">Hunter Profile</h1>
        <Button
          variant="ghost"
          size="sm"
          icon={<LogOut size={14} />}
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          Logout
        </Button>
      </div>

      {/* Profile Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4"
      >
        <GlowCard glowColor="purple">
          {/* Avatar Row */}
          <div className="flex items-center gap-4 mb-5">
            <div className="relative">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-display font-black select-none shrink-0"
                style={{
                  background: "linear-gradient(135deg, rgba(121,32,255,0.5) 0%, rgba(0,212,255,0.2) 100%)",
                  boxShadow: "0 0 30px rgba(121,32,255,0.5)",
                  border: "2px solid rgba(121,32,255,0.5)",
                }}
              >
                {session?.user?.name?.[0]?.toUpperCase() ?? "H"}
              </div>
              {/* Rank badge */}
              <div className="absolute -bottom-2 -right-2">
                <RankBadge rank={player.rank} size="sm" animated />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-white truncate">
                {session?.user?.name}
              </h2>
              <p className="text-xs text-void-300 font-mono">{player.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-mono text-gray-500">Level</span>
                <span
                  className="text-sm font-bold font-mono"
                  style={{ color: "#00d4ff" }}
                >
                  {player.level}
                </span>
              </div>
            </div>
          </div>

          {/* XP Bar */}
          <div className="mb-4">
            <XPBar
              currentXP={player.currentXP}
              level={player.level}
              showLabels
            />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2 pt-4 border-t border-white/5">
            {[
              { label: "Rank", value: player.rank, icon: "🏆" },
              { label: "Streak", value: `${player.dailyStreak}d`, icon: "🔥" },
              { label: "Quests", value: player.questsCompleted, icon: "⚔️" },
              { label: "Workouts", value: player.workoutsLogged, icon: "💪" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-base">{s.icon}</div>
                <div className="text-sm font-bold text-white mt-0.5">{s.value}</div>
                <div className="text-[10px] text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </GlowCard>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <GlowCard glowColor="none">
          <h3 className="text-sm font-semibold text-white mb-4">Attributes</h3>
          <div className="space-y-4">
            {STATS.map((stat, i) => (
              <StatBar
                key={stat}
                stat={stat}
                value={player[stat]}
                delay={i * 0.07}
              />
            ))}
          </div>
        </GlowCard>
      </motion.div>

      {/* Skills */}
      {skills && skills.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-4"
        >
          <GlowCard glowColor="none">
            <h3 className="text-sm font-semibold text-white mb-3">Skills</h3>
            <div className="space-y-3">
              {skills.map((playerSkill) => (
                <div
                  key={playerSkill.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5"
                >
                  <span className="text-xl">{playerSkill.skill?.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-white">
                        {playerSkill.skill?.name}
                      </span>
                      <span className="text-xs font-mono text-void-300">
                        Lv.{playerSkill.level}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-void-950/80 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-xp"
                        style={{
                          width: `${(playerSkill.level / (playerSkill.skill?.maxLevel ?? 10)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <GlowCard glowColor="gold">
            <div className="flex items-center gap-2 mb-3">
              <Trophy size={16} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-white">
                Achievements ({achievements.length})
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {achievements.map((ach) => {
                const rarity = rarityConfig[ach.rarity as keyof typeof rarityConfig];
                return (
                  <div
                    key={ach.id}
                    className="flex items-center gap-3 p-3 rounded-xl border bg-white/3"
                    style={{
                      borderColor: rarity.color + "30",
                      boxShadow: `0 0 10px ${rarity.color}10`,
                    }}
                  >
                    <span className="text-2xl">{ach.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {ach.title}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {ach.description}
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        color: rarity.color,
                        background: rarity.color + "18",
                      }}
                    >
                      {rarity.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Account Info */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <GlowCard glowColor="none">
          <h3 className="text-sm font-semibold text-white mb-3">Account</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">Email</span>
              <span className="text-xs text-gray-300 font-mono">{session?.user?.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-gray-500">Member since</span>
              <span className="text-xs text-gray-300 font-mono">
                {formatRelative(player.createdAt)}
              </span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <Button
              variant="danger"
              size="sm"
              fullWidth
              icon={<LogOut size={14} />}
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Sign Out
            </Button>
          </div>
        </GlowCard>
      </motion.div>
    </div>
  );
}
