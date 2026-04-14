"use client";

import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { Bell, Zap, TrendingUp } from "lucide-react";
import { usePlayer } from "@/hooks/usePlayer";
import { useQuests } from "@/hooks/useQuests";
import { useHabits } from "@/hooks/useHabits";
import { GlowCard } from "@/components/ui/GlowCard";
import { XPBar } from "@/components/ui/XPBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { StatBar } from "@/components/ui/StatBar";
import { ProfileSkeleton, QuestSkeleton } from "@/components/ui/LoadingSkeleton";
import { QuestCard } from "@/components/quests/QuestCard";
import { HabitRow } from "@/components/habits/HabitRow";
import { formatXP } from "@/utils/format";
import { STAT_CONFIG } from "@/types";
import type { StatKey } from "@/types";
import Link from "next/link";

export default function HomePage() {
  const { data: session } = useSession();
  const { player, isLoading: playerLoading } = usePlayer();
  const { quests, isLoading: questsLoading, completeQuest, incrementQuest } = useQuests("DAILY");
  const { habits, isLoading: habitsLoading, completeHabit } = useHabits();

  const pendingQuests = quests.filter((q) => q.status === "ACTIVE").slice(0, 3);
  const todayHabits = habits.filter((h) => h.isActive).slice(0, 4);
  const completedHabitsToday = todayHabits.filter((h) => h.completedToday).length;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="px-4 pt-safe-top pb-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between pt-4 pb-5">
        <div>
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-gray-500 font-mono tracking-wider uppercase"
          >
            {greeting()}, Hunter
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-xl font-bold text-white mt-0.5"
          >
            {session?.user?.name ?? "Hunter"}
          </motion.h1>
        </div>
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
          aria-label="Notifications"
        >
          <Bell size={18} className="text-gray-400" />
        </motion.button>
      </div>

      {/* Player Card */}
      {playerLoading ? (
        <ProfileSkeleton />
      ) : player ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlowCard className="mb-4" glowColor="purple">
            <div className="flex items-start gap-4">
              {/* Avatar + Rank */}
              <div className="relative shrink-0">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-black select-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(121,32,255,0.4), rgba(0,212,255,0.2))",
                    boxShadow: "0 0 20px rgba(121,32,255,0.4)",
                    border: "1.5px solid rgba(121,32,255,0.5)",
                  }}
                >
                  {session?.user?.name?.[0]?.toUpperCase() ?? "H"}
                </div>
                <div className="absolute -bottom-1.5 -right-1.5">
                  <RankBadge rank={player.rank} size="sm" animated />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs text-void-300 font-mono truncate">
                    {player.title}
                  </span>
                  <span className="text-xs font-mono text-gray-500 shrink-0 ml-2">
                    LVL{" "}
                    <span className="text-white font-bold text-sm">
                      {player.level}
                    </span>
                  </span>
                </div>
                <h2 className="text-base font-bold text-white truncate mb-3">
                  {session?.user?.name}
                </h2>
                <XPBar
                  currentXP={player.currentXP}
                  level={player.level}
                  showLabels
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5">
              {[
                { label: "Daily Streak", value: `${player.dailyStreak}d`, icon: "🔥" },
                { label: "Quests Done", value: player.questsCompleted, icon: "⚔️" },
                { label: "Total XP", value: formatXP(player.totalXP), icon: "⭐" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-base mb-0.5">{stat.icon}</div>
                  <div className="text-base font-bold text-white">{stat.value}</div>
                  <div className="text-[10px] text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </GlowCard>
        </motion.div>
      ) : null}

      {/* Daily Progress */}
      {player && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-4"
        >
          <GlowCard glowColor="blue" noPadding className="overflow-hidden">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-neon-blue" />
                  <span className="text-sm font-semibold text-white">Today&apos;s Stats</span>
                </div>
                <span className="text-xs font-mono text-gray-500">
                  {completedHabitsToday}/{todayHabits.length} habits
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {(["strength", "discipline", "health"] as StatKey[]).map((stat, i) => (
                  <StatBar
                    key={stat}
                    stat={stat}
                    value={player[stat]}
                    compact
                    delay={i * 0.1}
                  />
                ))}
              </div>
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Active Quests */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-void-400" />
            <h3 className="text-sm font-semibold text-white">Active Quests</h3>
          </div>
          <Link
            href="/quests"
            className="text-xs text-void-400 font-mono hover:text-void-300 transition-colors"
          >
            View all →
          </Link>
        </div>

        {questsLoading ? (
          <div className="space-y-3">
            {[0, 1].map((i) => <QuestSkeleton key={i} />)}
          </div>
        ) : pendingQuests.length > 0 ? (
          <div className="space-y-3">
            {pendingQuests.map((quest, i) => (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.07 }}
              >
                <QuestCard
                  quest={quest}
                  onComplete={() => completeQuest(quest.id)}
                  onIncrement={() => incrementQuest(quest.id)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <GlowCard glowColor="none" className="text-center py-6">
            <div className="text-2xl mb-2">⚔️</div>
            <p className="text-sm text-gray-500">All quests complete for today!</p>
            <Link
              href="/quests"
              className="text-xs text-void-400 mt-1 inline-block hover:text-void-300"
            >
              Add custom quest →
            </Link>
          </GlowCard>
        )}
      </motion.div>

      {/* Habits */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Daily Habits</h3>
          <Link
            href="/quests"
            className="text-xs text-void-400 font-mono hover:text-void-300 transition-colors"
          >
            Manage →
          </Link>
        </div>

        {habitsLoading ? (
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-16 rounded-2xl bg-shadow-card border border-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <GlowCard noPadding glowColor="none" className="overflow-hidden">
            {todayHabits.map((habit, i) => (
              <HabitRow
                key={habit.id}
                habit={habit}
                onComplete={() => completeHabit(habit.id)}
                isLast={i === todayHabits.length - 1}
              />
            ))}
            {todayHabits.length === 0 && (
              <div className="p-6 text-center">
                <p className="text-sm text-gray-500">No active habits yet.</p>
              </div>
            )}
          </GlowCard>
        )}
      </motion.div>
    </div>
  );
}
