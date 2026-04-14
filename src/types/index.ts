// ============================================================
// CORE TYPES
// ============================================================

export type Rank = "E" | "D" | "C" | "B" | "A" | "S";
export type QuestType = "DAILY" | "WEEKLY" | "CUSTOM" | "SPECIAL";
export type QuestStatus = "ACTIVE" | "COMPLETED" | "FAILED" | "EXPIRED";
export type QuestDifficulty = "E" | "D" | "C" | "B" | "A" | "S";
export type StatKey = "strength" | "discipline" | "consistency" | "intelligence" | "health";

export interface Player {
  id: string;
  userId: string;
  title: string;
  level: number;
  currentXP: number;
  totalXP: number;
  rank: Rank;
  strength: number;
  discipline: number;
  consistency: number;
  intelligence: number;
  health: number;
  dailyStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  questsCompleted: number;
  habitsCompleted: number;
  workoutsLogged: number;
  createdAt: string;
  updatedAt: string;
  user?: {
    username: string;
    email: string;
  };
}

export interface Quest {
  id: string;
  playerId: string;
  title: string;
  description?: string;
  type: QuestType;
  difficulty: QuestDifficulty;
  status: QuestStatus;
  xpReward: number;
  statRewards?: Record<StatKey, number>;
  targetCount: number;
  currentCount: number;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Habit {
  id: string;
  playerId: string;
  name: string;
  description?: string;
  icon: string;
  color: string;
  xpReward: number;
  statTarget?: StatKey;
  statBoost: number;
  streak: number;
  longestStreak: number;
  totalCompleted: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  completedToday?: boolean;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  completedAt: string;
  notes?: string;
}

export interface Workout {
  id: string;
  playerId: string;
  name: string;
  notes?: string;
  xpEarned: number;
  duration?: number;
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  exercises?: WorkoutExercise[];
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroup?: string;
}

export interface WorkoutExercise {
  id: string;
  workoutId: string;
  exerciseId: string;
  exercise?: Exercise;
  sets: WorkoutSet[];
}

export interface WorkoutSet {
  id: string;
  workoutExerciseId: string;
  setNumber: number;
  weight?: number;
  reps?: number;
  duration?: number;
  distance?: number;
  isPR: boolean;
  notes?: string;
}

export interface Achievement {
  id: string;
  playerId: string;
  title: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlockedAt: string;
}

export interface XPHistory {
  id: string;
  playerId: string;
  amount: number;
  source: string;
  description: string;
  createdAt: string;
}

export interface StatHistory {
  id: string;
  playerId: string;
  strength: number;
  discipline: number;
  consistency: number;
  intelligence: number;
  health: number;
  level: number;
  recordedAt: string;
}

export interface PlayerSkill {
  id: string;
  playerId: string;
  skillId: string;
  level: number;
  xp: number;
  unlockedAt: string;
  skill?: {
    id: string;
    name: string;
    description: string;
    icon: string;
    maxLevel: number;
    category: string;
  };
}

// ============================================================
// RANK CONFIG
// ============================================================

export const RANK_CONFIG: Record<Rank, {
  label: string;
  color: string;
  gradient: string;
  glow: string;
  minLevel: number;
  maxLevel: number;
}> = {
  E: {
    label: "E-Rank",
    color: "#9ca3af",
    gradient: "from-gray-400 to-gray-500",
    glow: "shadow-[0_0_15px_rgba(156,163,175,0.5)]",
    minLevel: 1,
    maxLevel: 10,
  },
  D: {
    label: "D-Rank",
    color: "#22c55e",
    gradient: "from-green-400 to-green-600",
    glow: "shadow-[0_0_15px_rgba(34,197,94,0.5)]",
    minLevel: 11,
    maxLevel: 25,
  },
  C: {
    label: "C-Rank",
    color: "#3b82f6",
    gradient: "from-blue-400 to-blue-600",
    glow: "shadow-[0_0_15px_rgba(59,130,246,0.5)]",
    minLevel: 26,
    maxLevel: 45,
  },
  B: {
    label: "B-Rank",
    color: "#8b5cf6",
    gradient: "from-violet-400 to-violet-600",
    glow: "shadow-[0_0_15px_rgba(139,92,246,0.5)]",
    minLevel: 46,
    maxLevel: 70,
  },
  A: {
    label: "A-Rank",
    color: "#f59e0b",
    gradient: "from-amber-400 to-amber-600",
    glow: "shadow-[0_0_15px_rgba(245,158,11,0.5)]",
    minLevel: 71,
    maxLevel: 90,
  },
  S: {
    label: "S-Rank",
    color: "#ef4444",
    gradient: "from-red-400 to-red-600",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.7)]",
    minLevel: 91,
    maxLevel: 100,
  },
};

export const STAT_CONFIG: Record<StatKey, {
  label: string;
  icon: string;
  color: string;
  description: string;
}> = {
  strength: {
    label: "Strength",
    icon: "💪",
    color: "#ef4444",
    description: "Physical power and muscle endurance",
  },
  discipline: {
    label: "Discipline",
    icon: "⚔️",
    color: "#7920ff",
    description: "Self-control and commitment to goals",
  },
  consistency: {
    label: "Consistency",
    icon: "🔥",
    color: "#f59e0b",
    description: "Sustained effort and habit formation",
  },
  intelligence: {
    label: "Intelligence",
    icon: "🧠",
    color: "#3b82f6",
    description: "Mental acuity and knowledge growth",
  },
  health: {
    label: "Health",
    icon: "❤️",
    color: "#22c55e",
    description: "Overall vitality and wellness",
  },
};
