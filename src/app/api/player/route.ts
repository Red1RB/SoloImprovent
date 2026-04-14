import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";
import { getRankForLevel } from "@/lib/xp";

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const fullPlayer = await prisma.player.findUnique({
    where: { id: player.id },
    include: { user: { select: { username: true, email: true } } },
  });

  return NextResponse.json(fullPlayer);
}

export async function PATCH(req: NextRequest) {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  try {
    const body = await req.json();
    const { stats } = body;

    const updatedPlayer = await prisma.player.update({
      where: { id: player.id },
      data: {
        ...(stats?.strength !== undefined && { strength: { increment: stats.strength } }),
        ...(stats?.discipline !== undefined && { discipline: { increment: stats.discipline } }),
        ...(stats?.consistency !== undefined && { consistency: { increment: stats.consistency } }),
        ...(stats?.intelligence !== undefined && { intelligence: { increment: stats.intelligence } }),
        ...(stats?.health !== undefined && { health: { increment: stats.health } }),
      },
      include: { user: { select: { username: true, email: true } } },
    });

    return NextResponse.json(updatedPlayer);
  } catch (error) {
    console.error("Player update error:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
