import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { getXPForLevel, getRankForLevel, getTitleForLevel } from "@/lib/xp";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const quest = await prisma.quest.findFirst({
    where: { id, playerId: player.id },
  });

  if (!quest) {
    return NextResponse.json({ error: "Quest not found" }, { status: 404 });
  }

  if (quest.status !== "ACTIVE") {
    return NextResponse.json({ error: "Quest already completed" }, { status: 400 });
  }

  // Mark quest complete
  const completedQuest = await prisma.quest.update({
    where: { id: quest.id },
    data: {
      status: "COMPLETED",
      completedAt: new Date(),
      currentCount: quest.targetCount,
    },
  });

  // Award XP and update player
  const xpGained = quest.xpReward;
  const statRewards = (quest.statRewards as Record<string, number>) ?? {};

  // Calculate new XP/level
  let newCurrentXP = player.currentXP + xpGained;
  let newLevel = player.level;
  const newTotalXP = player.totalXP + xpGained;

  while (newCurrentXP >= getXPForLevel(newLevel)) {
    newCurrentXP -= getXPForLevel(newLevel);
    newLevel++;
  }

  const newRank = getRankForLevel(newLevel);
  const newTitle = getTitleForLevel(newLevel);

  // Build stat increments
  const statIncrements: Record<string, any> = {};
  for (const [stat, amount] of Object.entries(statRewards)) {
    if (["strength", "discipline", "consistency", "intelligence", "health"].includes(stat)) {
      statIncrements[stat] = { increment: amount };
    }
  }

  // Update player
  const updatedPlayer = await prisma.player.update({
    where: { id: player.id },
    data: {
      currentXP: newCurrentXP,
      totalXP: newTotalXP,
      level: newLevel,
      rank: newRank,
      title: newTitle,
      questsCompleted: { increment: 1 },
      ...statIncrements,
    },
  });

  // Log XP history
  await prisma.xPHistory.create({
    data: {
      playerId: player.id,
      amount: xpGained,
      source: "quest",
      description: `Quest completed: ${quest.title}`,
    },
  });

  // Level up event
  const levelUpEvent =
    newLevel > player.level
      ? {
          oldLevel: player.level,
          newLevel,
          oldRank: getRankForLevel(player.level),
          newRank,
        }
      : undefined;

  return NextResponse.json({
    quest: completedQuest,
    xpGained,
    player: updatedPlayer,
    levelUpEvent,
  });
}
