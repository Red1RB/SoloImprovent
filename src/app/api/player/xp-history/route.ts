import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const xpHistory = await prisma.xPHistory.findMany({
    where: { playerId: player.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json(xpHistory);
}
