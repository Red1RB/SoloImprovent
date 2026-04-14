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

  const quest = await prisma.quest.findFirst({
    where: { id, playerId: player.id },
  });

  if (!quest) {
    return NextResponse.json({ error: "Quest not found" }, { status: 404 });
  }

  await prisma.quest.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
