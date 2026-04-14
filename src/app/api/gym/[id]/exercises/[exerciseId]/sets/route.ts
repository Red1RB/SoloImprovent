import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; exerciseId: string }> }
) {
  const { id, exerciseId } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const body = await req.json();
  const { setNumber, weight, reps, duration, distance, notes } = body;

  // Verify ownership
  const workoutExercise = await prisma.workoutExercise.findFirst({
    where: {
      id: exerciseId,
      workout: { id, playerId: player.id },
    },
    include: {
      exercise: true,
      sets: { orderBy: { setNumber: "asc" } },
    },
  });

  if (!workoutExercise) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Check for PR
  let isPR = false;
  if (weight && reps) {
    const existingPRs = await prisma.workoutSet.findMany({
      where: {
        workoutExercise: {
          exerciseId: workoutExercise.exerciseId,
          workout: { playerId: player.id },
        },
        reps: { gte: reps },
      },
      orderBy: { weight: "desc" },
      take: 1,
    });

    if (!existingPRs.length || existingPRs[0].weight! < weight) {
      isPR = true;
    }
  }

  const set = await prisma.workoutSet.create({
    data: {
      workoutExerciseId: exerciseId,
      setNumber: setNumber ?? workoutExercise.sets.length + 1,
      weight: weight ? parseFloat(weight) : undefined,
      reps: reps ? parseInt(reps) : undefined,
      duration,
      distance,
      isPR,
      notes,
    },
  });

  return NextResponse.json(set, { status: 201 });
}
