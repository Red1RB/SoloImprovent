import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { calculateWorkoutXP, getXPForLevel, getRankForLevel, getTitleForLevel } from "@/lib/xp";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const body = await req.json();
  const duration = body.duration ?? 30;

  const workout = await prisma.workout.findFirst({
    where: { id, playerId: player.id },
    include: {
      exercises: {
        include: { sets: true },
      },
    },
  });

  if (!workout) {
    return NextResponse.json({ error: "Workout not found" }, { status: 404 });
  }

  const setCount = workout.exercises.reduce(
    (acc, ex) => acc + ex.sets.length,
    0
  );
  const hasPR = workout.exercises.some((ex) =>
    ex.sets.some((s) => s.isPR)
  );

  const xpEarned = calculateWorkoutXP(
    duration,
    workout.exercises.length,
    setCount,
    hasPR
  );

  const completedWorkout = await prisma.workout.update({
    where: { id: workout.id },
    data: {
      completedAt: new Date(),
      duration,
      xpEarned,
    },
  });

  // Award XP
  let newCurrentXP = player.currentXP + xpEarned;
  let newLevel = player.level;
  const newTotalXP = player.totalXP + xpEarned;

  while (newCurrentXP >= getXPForLevel(newLevel)) {
    newCurrentXP -= getXPForLevel(newLevel);
    newLevel++;
  }

  await prisma.player.update({
    where: { id: player.id },
    data: {
      currentXP: newCurrentXP,
      totalXP: newTotalXP,
      level: newLevel,
      rank: getRankForLevel(newLevel),
      title: getTitleForLevel(newLevel),
      workoutsLogged: { increment: 1 },
      strength: { increment: Math.floor(setCount / 5) },
      health: { increment: 1 },
    },
  });

  await prisma.xPHistory.create({
    data: {
      playerId: player.id,
      amount: xpEarned,
      source: "workout",
      description: `${workout.name} — ${duration}min session`,
    },
  });

  return NextResponse.json({
    workout: completedWorkout,
    xpEarned,
  });
}
