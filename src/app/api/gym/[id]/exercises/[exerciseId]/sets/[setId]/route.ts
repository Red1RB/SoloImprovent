import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; exerciseId: string; setId: string }> }
) {
  const { id, exerciseId, setId } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const set = await prisma.workoutSet.findFirst({
    where: {
      id: setId,
      workoutExercise: {
        id: exerciseId,
        workout: { id, playerId: player.id },
      },
    },
  });

  if (!set) {
    return NextResponse.json({ error: "Set not found" }, { status: 404 });
  }

  await prisma.workoutSet.delete({ where: { id: set.id } });
  return NextResponse.json({ success: true });
}
