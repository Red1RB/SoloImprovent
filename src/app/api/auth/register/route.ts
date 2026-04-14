import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, email, password } = registerSchema.parse(body);

    // Check existing user
    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email or username already taken" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        player: {
          create: {
            title: "Novice Hunter",
            level: 1,
            currentXP: 0,
            totalXP: 0,
            rank: "E",
            strength: 10,
            discipline: 10,
            consistency: 10,
            intelligence: 10,
            health: 10,
          },
        },
      },
      select: {
        id: true,
        email: true,
        username: true,
      },
    });

    // Create starter quests
    const player = await prisma.player.findUnique({ where: { userId: user.id } });
    if (player) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(23, 59, 59, 999);

      await prisma.quest.createMany({
        data: [
          {
            playerId: player.id,
            title: "First Steps",
            description: "Complete your first quest to begin your journey",
            type: "DAILY",
            difficulty: "E",
            xpReward: 50,
            targetCount: 1,
            dueDate: tomorrow,
          },
          {
            playerId: player.id,
            title: "Awakening",
            description: "Log your first workout session",
            type: "DAILY",
            difficulty: "D",
            xpReward: 100,
            targetCount: 1,
            dueDate: tomorrow,
          },
        ],
      });

      // Add starter achievement
      await prisma.achievement.create({
        data: {
          playerId: player.id,
          title: "The Beginning",
          description: "Create your hunter profile",
          icon: "🌟",
          rarity: "common",
        },
      });
    }

    return NextResponse.json({ success: true, user }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("Register error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
