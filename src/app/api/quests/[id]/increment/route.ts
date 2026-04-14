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

  const quest = await prisma.quest.findFirst({
    where: { id, playerId: player.id, status: "ACTIVE" },
  });

  if (!quest) {
    return NextResponse.json({ error: "Quest not found" }, { status: 404 });
  }

  const newCount = Math.min(quest.currentCount + 1, quest.targetCount);

  const updated = await prisma.quest.update({
    where: { id: quest.id },
    data: { currentCount: newCount },
  });

  return NextResponse.json(updated);
}
