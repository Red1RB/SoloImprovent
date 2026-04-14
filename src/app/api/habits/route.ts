import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { isToday, isYesterday } from "date-fns";

const createHabitSchema = z.object({
  name: z.string().min(1).max(80),
  description: z.string().max(300).optional(),
  icon: z.string().default("⚡"),
  color: z.string().default("#7920ff"),
  xpReward: z.number().int().min(5).max(500).default(25),
  statTarget: z.string().optional(),
  statBoost: z.number().int().default(1),
});

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const habits = await prisma.habit.findMany({
    where: { playerId: player.id, isActive: true },
    include: {
      completions: {
        where: {
          completedAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
        orderBy: { completedAt: "desc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "asc" },
  });

  // Add completedToday flag
  const habitsWithToday = habits.map((h) => ({
    ...h,
    completedToday: h.completions.length > 0,
    completions: undefined,
  }));

  return NextResponse.json(habitsWithToday);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  try {
    const body = await req.json();
    const data = createHabitSchema.parse(body);

    const habit = await prisma.habit.create({
      data: {
        playerId: player.id,
        ...data,
      },
    });

    return NextResponse.json(habit, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create habit" }, { status: 500 });
  }
}
