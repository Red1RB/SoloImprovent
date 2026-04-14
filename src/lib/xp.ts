import type { Rank } from "@/types";

// XP required to reach each level
export function getXPForLevel(level: number): number {
  // Exponential scaling: base 100 XP * level^1.5
  return Math.floor(100 * Math.pow(level, 1.5));
}

// Total XP required to reach a level from level 1
export function getTotalXPForLevel(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += getXPForLevel(i);
  }
  return total;
}

// Get XP needed for next level
export function getXPToNextLevel(currentLevel: number): number {
  return getXPForLevel(currentLevel);
}

// Get XP progress percentage for current level
export function getXPProgress(currentXP: number, level: number): number {
  const needed = getXPForLevel(level);
  return Math.min(Math.round((currentXP / needed) * 100), 100);
}

// Calculate rank based on level
export function getRankForLevel(level: number): Rank {
  if (level >= 91) return "S";
  if (level >= 71) return "A";
  if (level >= 46) return "B";
  if (level >= 26) return "C";
  if (level >= 11) return "D";
  return "E";
}

// XP rewards by difficulty
export const DIFFICULTY_XP: Record<string, number> = {
  E: 50,
  D: 100,
  C: 200,
  B: 400,
  A: 750,
  S: 1500,
};

// Habit streak bonus multipliers
export function getStreakMultiplier(streak: number): number {
  if (streak >= 30) return 2.0;
  if (streak >= 14) return 1.75;
  if (streak >= 7) return 1.5;
  if (streak >= 3) return 1.25;
  return 1.0;
}

// Workout XP based on duration and exercises
export function calculateWorkoutXP(
  duration: number,
  exerciseCount: number,
  setCount: number,
  hasPR: boolean
): number {
  const base = 50;
  const durationBonus = Math.floor(duration / 5) * 10;
  const exerciseBonus = exerciseCount * 15;
  const setBonus = setCount * 5;
  const prBonus = hasPR ? 100 : 0;

  return base + durationBonus + exerciseBonus + setBonus + prBonus;
}

// Level up title system
export const LEVEL_TITLES: { minLevel: number; title: string }[] = [
  { minLevel: 1, title: "Novice Hunter" },
  { minLevel: 5, title: "Apprentice Hunter" },
  { minLevel: 10, title: "Rookie Hunter" },
  { minLevel: 15, title: "Iron Hunter" },
  { minLevel: 20, title: "Bronze Hunter" },
  { minLevel: 25, title: "Silver Hunter" },
  { minLevel: 30, title: "Gold Hunter" },
  { minLevel: 40, title: "Elite Hunter" },
  { minLevel: 50, title: "Champion Hunter" },
  { minLevel: 60, title: "Master Hunter" },
  { minLevel: 70, title: "Grand Master" },
  { minLevel: 80, title: "National Level Hunter" },
  { minLevel: 90, title: "S-Rank Hunter" },
  { minLevel: 95, title: "Shadow Monarch" },
];

export function getTitleForLevel(level: number): string {
  const matching = [...LEVEL_TITLES].reverse().find((t) => level >= t.minLevel);
  return matching?.title ?? "Novice Hunter";
}
