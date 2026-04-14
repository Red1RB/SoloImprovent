import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { getXPForLevel, getRankForLevel, getStreakMultiplier, getTitleForLevel } from "@/lib/xp";
import { isToday, isYesterday } from "date-fns";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const habit = await prisma.habit.findFirst({
    where: { id, playerId: player.id, isActive: true },
    include: {
      completions: {
        orderBy: { completedAt: "desc" },
        take: 2,
      },
    },
  });

  if (!habit) {
    return NextResponse.json({ error: "Habit not found" }, { status: 404 });
  }

  // Check if already completed today
  const completedToday = habit.completions.some((c) =>
    isToday(new Date(c.completedAt))
  );

  if (completedToday) {
    return NextResponse.json({ error: "Already completed today" }, { status: 400 });
  }

  // Calculate streak
  const lastCompletion = habit.completions[0];
  let newStreak = habit.streak;

  if (!lastCompletion) {
    newStreak = 1;
  } else if (isYesterday(new Date(lastCompletion.completedAt))) {
    newStreak = habit.streak + 1;
  } else if (!isToday(new Date(lastCompletion.completedAt))) {
    newStreak = 1; // Streak broken
  }

  const multiplier = getStreakMultiplier(newStreak);
  const xpGained = Math.round(habit.xpReward * multiplier);

  // Create completion
  await prisma.habitCompletion.create({
    data: { habitId: habit.id },
  });

  // Update habit streak
  const updatedHabit = await prisma.habit.update({
    where: { id: habit.id },
    data: {
      streak: newStreak,
      longestStreak: Math.max(habit.longestStreak, newStreak),
      totalCompleted: { increment: 1 },
    },
  });

  // Award XP to player
  let newCurrentXP = player.currentXP + xpGained;
  let newLevel = player.level;
  const newTotalXP = player.totalXP + xpGained;

  while (newCurrentXP >= getXPForLevel(newLevel)) {
    newCurrentXP -= getXPForLevel(newLevel);
    newLevel++;
  }

  const newRank = getRankForLevel(newLevel);
  const newTitle = getTitleForLevel(newLevel);

  // Apply stat boost
  const statUpdates: Record<string, any> = {};
  if (habit.statTarget) {
    statUpdates[habit.statTarget] = { increment: habit.statBoost };
  }

  await prisma.player.update({
    where: { id: player.id },
    data: {
      currentXP: newCurrentXP,
      totalXP: newTotalXP,
      level: newLevel,
      rank: newRank,
      title: newTitle,
      habitsCompleted: { increment: 1 },
      ...statUpdates,
    },
  });

  // Log XP
  await prisma.xPHistory.create({
    data: {
      playerId: player.id,
      amount: xpGained,
      source: "habit",
      description: `${habit.name} — ${newStreak}d streak`,
    },
  });

  return NextResponse.json({
    habit: { ...updatedHabit, completedToday: true },
    xpGained,
    streakBonus: multiplier > 1,
    newStreak,
  });
}
