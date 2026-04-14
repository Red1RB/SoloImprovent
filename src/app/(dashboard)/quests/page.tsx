"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Sword, Calendar, Target, Flame, X, Check } from "lucide-react";
import { useQuests } from "@/hooks/useQuests";
import { useHabits } from "@/hooks/useHabits";
import { QuestCard } from "@/components/quests/QuestCard";
import { HabitRow } from "@/components/habits/HabitRow";
import { GlowCard } from "@/components/ui/GlowCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { QuestSkeleton } from "@/components/ui/LoadingSkeleton";
import { cn } from "@/utils/cn";
import type { QuestType, QuestDifficulty } from "@/types";

type TabType = "quests" | "habits";
type QuestFilter = "ALL" | "DAILY" | "WEEKLY" | "CUSTOM";

export default function QuestsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("quests");
  const [filter, setFilter] = useState<QuestFilter>("ALL");
  const [showCreateQuest, setShowCreateQuest] = useState(false);
  const [showCreateHabit, setShowCreateHabit] = useState(false);

  const { quests, isLoading, completeQuest, incrementQuest, deleteQuest, createQuest, isCreating } = useQuests(
    filter !== "ALL" ? (filter as QuestType) : undefined
  );
  const { habits, isLoading: habitsLoading, completeHabit, createHabit, deleteHabit, isCreating: isCreatingHabit } = useHabits();

  const [questForm, setQuestForm] = useState({
    title: "",
    description: "",
    type: "DAILY" as QuestType,
    difficulty: "D" as QuestDifficulty,
    targetCount: 1,
  });
  const [habitForm, setHabitForm] = useState({
    name: "",
    description: "",
    icon: "⚡",
    color: "#7920ff",
    xpReward: 25,
  });

  const activeQuests = quests.filter((q) => q.status === "ACTIVE");
  const completedQuests = quests.filter((q) => q.status === "COMPLETED");

  const handleCreateQuest = () => {
    if (!questForm.title.trim()) return;
    createQuest(questForm);
    setQuestForm({ title: "", description: "", type: "DAILY", difficulty: "D", targetCount: 1 });
    setShowCreateQuest(false);
  };

  const handleCreateHabit = () => {
    if (!habitForm.name.trim()) return;
    createHabit(habitForm);
    setHabitForm({ name: "", description: "", icon: "⚡", color: "#7920ff", xpReward: 25 });
    setShowCreateHabit(false);
  };

  const tabs = [
    { key: "quests", label: "Quests", icon: Sword },
    { key: "habits", label: "Habits", icon: Flame },
  ] as const;

  const filters: { key: QuestFilter; label: string }[] = [
    { key: "ALL", label: "All" },
    { key: "DAILY", label: "Daily" },
    { key: "WEEKLY", label: "Weekly" },
    { key: "CUSTOM", label: "Custom" },
  ];

  return (
    <div className="px-4 pt-4 pb-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Quests & Habits</h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            {activeQuests.length} active quest{activeQuests.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          size="sm"
          variant="primary"
          icon={<Plus size={14} />}
          onClick={() =>
            activeTab === "quests"
              ? setShowCreateQuest(true)
              : setShowCreateHabit(true)
          }
        >
          Add
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-white/5 border border-white/5 mb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-void-700 text-white shadow-glow-sm"
                  : "text-gray-500"
              )}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Quest Tab */}
      <AnimatePresence mode="wait">
        {activeTab === "quests" && (
          <motion.div
            key="quests"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.2 }}
          >
            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 mb-4 scrollbar-hide">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-mono font-medium whitespace-nowrap transition-all",
                    filter === f.key
                      ? "bg-void-700 text-void-200 border border-void-500/40"
                      : "bg-white/5 text-gray-500 border border-white/5"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => <QuestSkeleton key={i} />)}
              </div>
            ) : (
              <div className="space-y-3">
                {activeQuests.map((quest) => (
                  <QuestCard
                    key={quest.id}
                    quest={quest}
                    onComplete={() => completeQuest(quest.id)}
                    onIncrement={() => incrementQuest(quest.id)}
                    onDelete={() => deleteQuest(quest.id)}
                  />
                ))}

                {completedQuests.length > 0 && (
                  <>
                    <div className="flex items-center gap-2 mt-4 mb-2">
                      <div className="h-px flex-1 bg-white/5" />
                      <span className="text-xs text-gray-600 font-mono">
                        Completed ({completedQuests.length})
                      </span>
                      <div className="h-px flex-1 bg-white/5" />
                    </div>
                    {completedQuests.map((quest) => (
                      <QuestCard key={quest.id} quest={quest} />
                    ))}
                  </>
                )}

                {activeQuests.length === 0 && completedQuests.length === 0 && (
                  <GlowCard glowColor="none" className="text-center py-10">
                    <div className="text-4xl mb-3">⚔️</div>
                    <p className="text-white font-medium mb-1">No quests yet</p>
                    <p className="text-sm text-gray-500">
                      Add your first quest to start leveling up
                    </p>
                  </GlowCard>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Habits Tab */}
        {activeTab === "habits" && (
          <motion.div
            key="habits"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
          >
            {habitsLoading ? (
              <div className="space-y-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-16 rounded-2xl bg-shadow-card border border-white/5 animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                {habits.filter((h) => h.isActive).length > 0 ? (
                  <GlowCard noPadding glowColor="none">
                    {habits
                      .filter((h) => h.isActive)
                      .map((habit, i, arr) => (
                        <HabitRow
                          key={habit.id}
                          habit={habit}
                          onComplete={() => completeHabit(habit.id)}
                          isLast={i === arr.length - 1}
                        />
                      ))}
                  </GlowCard>
                ) : (
                  <GlowCard glowColor="none" className="text-center py-10">
                    <div className="text-4xl mb-3">🔥</div>
                    <p className="text-white font-medium mb-1">No habits yet</p>
                    <p className="text-sm text-gray-500">
                      Build consistency with daily habits
                    </p>
                  </GlowCard>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Quest Modal */}
      <AnimatePresence>
        {showCreateQuest && (
          <CreateModal title="New Quest" onClose={() => setShowCreateQuest(false)}>
            <div className="space-y-3">
              <Input
                label="Quest Title"
                placeholder="e.g. Morning Run"
                value={questForm.title}
                onChange={(e) => setQuestForm({ ...questForm, title: e.target.value })}
              />
              <Input
                label="Description (optional)"
                placeholder="What is this quest about?"
                value={questForm.description}
                onChange={(e) => setQuestForm({ ...questForm, description: e.target.value })}
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["DAILY", "WEEKLY", "CUSTOM"] as QuestType[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setQuestForm({ ...questForm, type: t })}
                      className={cn(
                        "py-2 rounded-xl text-xs font-mono border transition-all",
                        questForm.type === t
                          ? "bg-void-700 text-void-200 border-void-500/50"
                          : "bg-white/5 text-gray-500 border-white/5"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Difficulty</label>
                <div className="grid grid-cols-6 gap-1.5">
                  {(["E", "D", "C", "B", "A", "S"] as QuestDifficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => setQuestForm({ ...questForm, difficulty: d })}
                      className={cn(
                        "py-2 rounded-xl text-xs font-mono font-bold border transition-all",
                        questForm.difficulty === d
                          ? "bg-void-700 text-void-200 border-void-500/50"
                          : "bg-white/5 text-gray-500 border-white/5"
                      )}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                fullWidth
                onClick={handleCreateQuest}
                loading={isCreating}
                icon={<Check size={14} />}
              >
                Create Quest
              </Button>
            </div>
          </CreateModal>
        )}

        {showCreateHabit && (
          <CreateModal title="New Habit" onClose={() => setShowCreateHabit(false)}>
            <div className="space-y-3">
              <Input
                label="Habit Name"
                placeholder="e.g. Morning Workout"
                value={habitForm.name}
                onChange={(e) => setHabitForm({ ...habitForm, name: e.target.value })}
              />
              <Input
                label="Description (optional)"
                placeholder="Why this habit?"
                value={habitForm.description}
                onChange={(e) => setHabitForm({ ...habitForm, description: e.target.value })}
              />

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Icon</label>
                  <Input
                    placeholder="⚡"
                    value={habitForm.icon}
                    onChange={(e) => setHabitForm({ ...habitForm, icon: e.target.value })}
                    className="text-center text-xl"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-1.5">Color</label>
                  <input
                    type="color"
                    value={habitForm.color}
                    onChange={(e) => setHabitForm({ ...habitForm, color: e.target.value })}
                    className="w-full h-[44px] rounded-xl cursor-pointer bg-shadow-card border border-white/10"
                  />
                </div>
              </div>

              <Button
                fullWidth
                onClick={handleCreateHabit}
                loading={isCreatingHabit}
                icon={<Check size={14} />}
              >
                Create Habit
              </Button>
            </div>
          </CreateModal>
        )}
      </AnimatePresence>
    </div>
  );
}

function CreateModal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-shadow-100 p-5"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        style={{ boxShadow: "0 -20px 60px rgba(0,0,0,0.5)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"
          >
            <X size={14} className="text-gray-400" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
