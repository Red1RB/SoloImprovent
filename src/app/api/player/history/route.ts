import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const history = await prisma.statHistory.findMany({
    where: { playerId: player.id },
    orderBy: { recordedAt: "asc" },
    take: 30,
  });

  return NextResponse.json(history);
}
