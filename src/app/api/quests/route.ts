import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { DIFFICULTY_XP } from "@/lib/xp";

const createQuestSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  type: z.enum(["DAILY", "WEEKLY", "CUSTOM", "SPECIAL"]),
  difficulty: z.enum(["E", "D", "C", "B", "A", "S"]).default("D"),
  targetCount: z.number().int().min(1).max(100).default(1),
  dueDate: z.string().optional(),
  statRewards: z.record(z.number()).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");

  const quests = await prisma.quest.findMany({
    where: {
      playerId: player.id,
      ...(type ? { type: type as any } : {}),
    },
    orderBy: [
      { status: "asc" }, // ACTIVE first
      { createdAt: "desc" },
    ],
  });

  return NextResponse.json(quests);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  try {
    const body = await req.json();
    const data = createQuestSchema.parse(body);

    const xpReward = DIFFICULTY_XP[data.difficulty];

    // Calculate due date based on type
    let dueDate = data.dueDate ? new Date(data.dueDate) : undefined;
    if (!dueDate) {
      const now = new Date();
      if (data.type === "DAILY") {
        dueDate = new Date(now);
        dueDate.setHours(23, 59, 59, 999);
      } else if (data.type === "WEEKLY") {
        dueDate = new Date(now);
        dueDate.setDate(dueDate.getDate() + 7);
        dueDate.setHours(23, 59, 59, 999);
      }
    }

    const quest = await prisma.quest.create({
      data: {
        playerId: player.id,
        title: data.title,
        description: data.description,
        type: data.type,
        difficulty: data.difficulty,
        xpReward,
        statRewards: data.statRewards as any,
        targetCount: data.targetCount,
        dueDate,
      },
    });

    return NextResponse.json(quest, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error("Quest create error:", error);
    return NextResponse.json({ error: "Failed to create quest" }, { status: 500 });
  }
}
