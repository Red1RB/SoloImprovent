import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const workouts = await prisma.workout.findMany({
    where: { playerId: player.id },
    include: {
      exercises: {
        include: {
          exercise: true,
          sets: true,
        },
      },
    },
    orderBy: { startedAt: "desc" },
    take: 20,
  });

  return NextResponse.json(workouts);
}

export async function POST(req: NextRequest) {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  try {
    const body = await req.json();
    const { name } = body;

    if (!name?.trim()) {
      return NextResponse.json({ error: "Name required" }, { status: 400 });
    }

    const workout = await prisma.workout.create({
      data: {
        playerId: player.id,
        name: name.trim(),
      },
      include: { exercises: { include: { exercise: true, sets: true } } },
    });

    return NextResponse.json(workout, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create workout" }, { status: 500 });
  }
}
