import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const workout = await prisma.workout.findFirst({
    where: { id, playerId: player.id },
  });

  if (!workout) {
    return NextResponse.json({ error: "Workout not found" }, { status: 404 });
  }

  const body = await req.json();
  const { exerciseId } = body;

  if (!exerciseId) {
    return NextResponse.json({ error: "exerciseId required" }, { status: 400 });
  }

  const workoutExercise = await prisma.workoutExercise.create({
    data: {
      workoutId: workout.id,
      exerciseId,
    },
    include: {
      exercise: true,
      sets: true,
    },
  });

  return NextResponse.json(workoutExercise, { status: 201 });
}
