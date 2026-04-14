import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthPlayer } from "@/lib/api-helpers";

export async function GET() {
  const auth = await getAuthPlayer();
  if ("error" in auth) return auth.error;
  const { player } = auth;

  const skills = await prisma.playerSkill.findMany({
    where: { playerId: player.id },
    include: { skill: true },
  });

  return NextResponse.json(skills);
}
