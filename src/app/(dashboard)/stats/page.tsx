"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Activity, Dumbbell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import axios from "axios";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  LineChart,
  Line,
} from "recharts";
import { usePlayer } from "@/hooks/usePlayer";
import { GlowCard } from "@/components/ui/GlowCard";
import { StatBar } from "@/components/ui/StatBar";
import { Skeleton } from "@/components/ui/LoadingSkeleton";
import type { StatHistory, XPHistory } from "@/types";
import { STAT_CONFIG, type StatKey } from "@/types";
import { format } from "date-fns";

const STATS: StatKey[] = ["strength", "discipline", "consistency", "intelligence", "health"];

export default function StatsPage() {
  const { data: session } = useSession();
  const { player, isLoading: playerLoading } = usePlayer();

  const { data: statHistory, isLoading: historyLoading } = useQuery({
    queryKey: ["statHistory"],
    queryFn: async () => {
      const { data } = await axios.get<StatHistory[]>("/api/player/history");
      return data;
    },
    enabled: !!session,
  });

  const { data: xpHistory, isLoading: xpLoading } = useQuery({
    queryKey: ["xpHistory"],
    queryFn: async () => {
      const { data } = await axios.get<XPHistory[]>("/api/player/xp-history");
      return data;
    },
    enabled: !!session,
  });

  // Prepare chart data
  const xpChartData = xpHistory
    ? (() => {
        const grouped: Record<string, number> = {};
        xpHistory.forEach((h) => {
          const day = format(new Date(h.createdAt), "MMM d");
          grouped[day] = (grouped[day] ?? 0) + h.amount;
        });
        return Object.entries(grouped).map(([day, xp]) => ({ day, xp }));
      })()
    : [];

  const statChartData = player
    ? STATS.map((stat) => ({
        stat: STAT_CONFIG[stat].label,
        value: player[stat],
        fullMark: 100,
      }))
    : [];

  const levelHistoryData = statHistory?.map((s) => ({
    date: format(new Date(s.recordedAt), "MMM d"),
    level: s.level,
  })) ?? [];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-shadow-100 border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} className="font-mono font-bold" style={{ color: p.color }}>
            {p.value} {p.name === "xp" ? "XP" : ""}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="px-4 pt-4 pb-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Stats & Analytics</h1>
        <p className="text-xs text-gray-500 font-mono mt-0.5">
          Your performance over time
        </p>
      </div>

      {/* Player Summary */}
      {playerLoading ? (
        <div className="space-y-3 mb-4">
          <Skeleton className="h-24 rounded-2xl" />
        </div>
      ) : player ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-3 mb-4"
        >
          {[
            { label: "Level", value: player.level, icon: "⭐", color: "#ffd700" },
            { label: "Total XP", value: player.totalXP.toLocaleString(), icon: "⚡", color: "#00d4ff" },
            { label: "Quests Done", value: player.questsCompleted, icon: "⚔️", color: "#a87aff" },
            { label: "Day Streak", value: `${player.dailyStreak}d`, icon: "🔥", color: "#f59e0b" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
            >
              <GlowCard glowColor="none" className="py-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{stat.icon}</span>
                  <span className="text-xs text-gray-500">{stat.label}</span>
                </div>
                <div
                  className="text-2xl font-bold font-mono"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      ) : null}

      {/* XP Over Time */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <GlowCard glowColor="blue">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-neon-blue" />
            <span className="text-sm font-semibold text-white">XP Gained</span>
            <span className="text-xs text-gray-500 font-mono ml-auto">Last 7 days</span>
          </div>

          {xpLoading ? (
            <Skeleton className="h-32 rounded-xl" />
          ) : (
            <div className="h-32 -mx-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={xpChartData}>
                  <defs>
                    <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7920ff" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#7920ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 10, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="xp"
                    stroke="#7920ff"
                    strokeWidth={2}
                    fill="url(#xpGrad)"
                    dot={{ fill: "#7920ff", r: 3 }}
                    activeDot={{ r: 5, fill: "#a87aff" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlowCard>
      </motion.div>

      {/* Stats Radar */}
      {player && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-4"
        >
          <GlowCard glowColor="purple">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={16} className="text-void-400" />
              <span className="text-sm font-semibold text-white">Stat Distribution</span>
            </div>
            <div className="h-48 -mx-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={statChartData}>
                  <PolarGrid stroke="rgba(255,255,255,0.05)" />
                  <PolarAngleAxis
                    dataKey="stat"
                    tick={{ fontSize: 10, fill: "#6b7280" }}
                  />
                  <Radar
                    name="Stats"
                    dataKey="value"
                    stroke="#7920ff"
                    fill="#7920ff"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Level Progression */}
      {levelHistoryData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <GlowCard glowColor="gold">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 size={16} className="text-amber-400" />
              <span className="text-sm font-semibold text-white">Level Growth</span>
            </div>
            <div className="h-28 -mx-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={levelHistoryData}>
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="level"
                    stroke="#ffd700"
                    strokeWidth={2.5}
                    dot={{ fill: "#ffd700", r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </motion.div>
      )}

      {/* Detailed Stats */}
      {player && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <GlowCard glowColor="none">
            <h3 className="text-sm font-semibold text-white mb-4">Attribute Stats</h3>
            <div className="space-y-4">
              {STATS.map((stat, i) => (
                <StatBar
                  key={stat}
                  stat={stat}
                  value={player[stat]}
                  delay={i * 0.08}
                />
              ))}
            </div>
          </GlowCard>
        </motion.div>
      )}
    </div>
  );
}
