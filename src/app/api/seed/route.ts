import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

/**
 * POST /api/seed
 * Seeds the database with demo data.
 * Protected by SEED_SECRET env var — pass it as ?secret=xxx
 *
 * Example: POST https://your-app.vercel.app/api/seed?secret=your_seed_secret
 *
 * Set SEED_SECRET in Vercel environment variables.
 */
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  const seedSecret = process.env.SEED_SECRET;

  // Require a secret to prevent unauthorized seeding
  if (!seedSecret || secret !== seedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const hashedPassword = await bcrypt.hash("password123", 12);

    const user = await prisma.user.upsert({
      where: { email: "hunter@soloimprovent.com" },
      update: { password: hashedPassword },
      create: {
        email: "hunter@soloimprovent.com",
        username: "SungJinWoo",
        password: hashedPassword,
      },
    });

    const player = await prisma.player.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        title: "Shadow Monarch",
        level: 12,
        currentXP: 2340,
        totalXP: 14840,
        rank: "B",
        strength: 42,
        discipline: 38,
        consistency: 35,
        intelligence: 45,
        health: 40,
        dailyStreak: 7,
        longestStreak: 14,
        questsCompleted: 67,
        habitsCompleted: 203,
        workoutsLogged: 23,
      },
    });

    // Seed exercises
    const exerciseData = [
      { name: "Bench Press", category: "chest", muscleGroup: "Pectorals" },
      { name: "Squat", category: "legs", muscleGroup: "Quadriceps" },
      { name: "Deadlift", category: "back", muscleGroup: "Posterior Chain" },
      { name: "Pull Up", category: "back", muscleGroup: "Latissimus Dorsi" },
      { name: "Overhead Press", category: "shoulders", muscleGroup: "Deltoids" },
      { name: "Barbell Row", category: "back", muscleGroup: "Rhomboids" },
      { name: "Dumbbell Curl", category: "arms", muscleGroup: "Biceps" },
      { name: "Tricep Dip", category: "arms", muscleGroup: "Triceps" },
      { name: "Plank", category: "core", muscleGroup: "Core" },
      { name: "Running", category: "cardio", muscleGroup: "Full Body" },
      { name: "Incline Dumbbell Press", category: "chest", muscleGroup: "Upper Pectorals" },
      { name: "Leg Press", category: "legs", muscleGroup: "Quadriceps" },
      { name: "Romanian Deadlift", category: "legs", muscleGroup: "Hamstrings" },
      { name: "Face Pull", category: "shoulders", muscleGroup: "Rear Deltoids" },
      { name: "Cable Fly", category: "chest", muscleGroup: "Pectorals" },
      { name: "Lat Pulldown", category: "back", muscleGroup: "Latissimus Dorsi" },
    ];

    for (const ex of exerciseData) {
      await prisma.exercise.upsert({
        where: { name: ex.name },
        update: {},
        create: ex,
      });
    }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(23, 59, 59, 999);

    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    nextWeek.setHours(23, 59, 59, 999);

    // Clear existing quests and habits to avoid duplicates
    await prisma.quest.deleteMany({ where: { playerId: player.id } });
    await prisma.habit.deleteMany({ where: { playerId: player.id } });
    await prisma.achievement.deleteMany({ where: { playerId: player.id } });

    await prisma.quest.createMany({
      data: [
        {
          playerId: player.id,
          title: "Morning Warrior",
          description: "Complete your morning workout routine",
          type: "DAILY",
          difficulty: "C",
          status: "ACTIVE",
          xpReward: 150,
          statRewards: { strength: 2, discipline: 1 },
          targetCount: 1,
          currentCount: 0,
          dueDate: tomorrow,
        },
        {
          playerId: player.id,
          title: "Knowledge Seeker",
          description: "Read or study for 30 minutes",
          type: "DAILY",
          difficulty: "D",
          status: "ACTIVE",
          xpReward: 100,
          statRewards: { intelligence: 2 },
          targetCount: 1,
          currentCount: 0,
          dueDate: tomorrow,
        },
        {
          playerId: player.id,
          title: "Hydration Protocol",
          description: "Drink 8 glasses of water today",
          type: "DAILY",
          difficulty: "E",
          status: "ACTIVE",
          xpReward: 50,
          statRewards: { health: 1 },
          targetCount: 8,
          currentCount: 3,
          dueDate: tomorrow,
        },
        {
          playerId: player.id,
          title: "Shadow Meditation",
          description: "Meditate for 10 minutes",
          type: "DAILY",
          difficulty: "D",
          status: "COMPLETED",
          xpReward: 75,
          statRewards: { discipline: 2, intelligence: 1 },
          targetCount: 1,
          currentCount: 1,
          dueDate: tomorrow,
          completedAt: new Date(),
        },
        {
          playerId: player.id,
          title: "Iron Will",
          description: "Complete 5 gym workouts this week",
          type: "WEEKLY",
          difficulty: "B",
          status: "ACTIVE",
          xpReward: 500,
          statRewards: { strength: 5, health: 3 },
          targetCount: 5,
          currentCount: 2,
          dueDate: nextWeek,
        },
      ],
    });

    await prisma.habit.createMany({
      data: [
        {
          playerId: player.id,
          name: "Morning Workout",
          description: "Hit the gym or do a home workout",
          icon: "💪",
          color: "#7920ff",
          xpReward: 50,
          statTarget: "strength",
          statBoost: 1,
          streak: 7,
          longestStreak: 14,
          totalCompleted: 45,
        },
        {
          playerId: player.id,
          name: "Cold Shower",
          description: "Build mental fortitude daily",
          icon: "🧊",
          color: "#00d4ff",
          xpReward: 30,
          statTarget: "discipline",
          statBoost: 1,
          streak: 5,
          longestStreak: 10,
          totalCompleted: 38,
        },
        {
          playerId: player.id,
          name: "Read 20 Pages",
          description: "Feed your mind every day",
          icon: "📚",
          color: "#f59e0b",
          xpReward: 35,
          statTarget: "intelligence",
          statBoost: 1,
          streak: 3,
          longestStreak: 21,
          totalCompleted: 62,
        },
        {
          playerId: player.id,
          name: "Meditate",
          description: "10 minutes of mindfulness",
          icon: "🧘",
          color: "#22c55e",
          xpReward: 25,
          statTarget: "discipline",
          statBoost: 1,
          streak: 7,
          longestStreak: 14,
          totalCompleted: 51,
        },
      ],
    });

    await prisma.achievement.createMany({
      data: [
        { playerId: player.id, title: "First Blood", description: "Complete your first quest", icon: "⚔️", rarity: "common" },
        { playerId: player.id, title: "Streak Hunter", description: "Maintain a 7-day streak", icon: "🔥", rarity: "rare" },
        { playerId: player.id, title: "Iron Will", description: "Complete 20 workouts", icon: "🏋️", rarity: "rare" },
        { playerId: player.id, title: "Shadow Ascendant", description: "Reach rank B", icon: "🌑", rarity: "epic" },
        { playerId: player.id, title: "The Beginning", description: "Create your hunter profile", icon: "🌟", rarity: "common" },
      ],
    });

    // Add stat history
    await prisma.statHistory.deleteMany({ where: { playerId: player.id } });
    for (let i = 7; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      await prisma.statHistory.create({
        data: {
          playerId: player.id,
          strength: 42 - i,
          discipline: 38 - i,
          consistency: 35 - Math.floor(i / 2),
          intelligence: 45 - i,
          health: 40 - i,
          level: 12 - Math.floor(i / 2),
          recordedAt: date,
        },
      });
    }

    // XP history
    await prisma.xPHistory.deleteMany({ where: { playerId: player.id } });
    await prisma.xPHistory.createMany({
      data: [
        { playerId: player.id, amount: 150, source: "quest", description: "Morning Warrior completed" },
        { playerId: player.id, amount: 50, source: "habit", description: "Cold Shower streak bonus" },
        { playerId: player.id, amount: 200, source: "workout", description: "Leg Day session" },
        { playerId: player.id, amount: 100, source: "quest", description: "Knowledge Seeker completed" },
        { playerId: player.id, amount: 75, source: "habit", description: "Morning Workout completed" },
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      demo: {
        email: "hunter@soloimprovent.com",
        password: "password123",
      },
    });
  } catch (error: any) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Seed failed", detail: error?.message },
      { status: 500 }
    );
  }
}
