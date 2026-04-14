import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const habit = await prisma.habit.findFirst({
    where: { id, playerId: player.id },
  });

  if (!habit) {
    return NextResponse.json({ error: "Habit not found" }, { status: 404 });
  }

  // Soft delete
  await prisma.habit.update({
    where: { id },
    data: { isActive: false },
  });

  return NextResponse.json({ success: true });
}
