import { PrismaClient, Rank, QuestType, QuestDifficulty, QuestStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create demo user
  const hashedPassword = await bcrypt.hash("password123", 12);

  const user = await prisma.user.upsert({
    where: { email: "hunter@soloimprovent.com" },
    update: {},
    create: {
      email: "hunter@soloimprovent.com",
      username: "SungJinWoo",
      password: hashedPassword,
    },
  });

  // Create player profile
  const player = await prisma.player.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      title: "Shadow Monarch",
      level: 12,
      currentXP: 2340,
      totalXP: 14840,
      rank: Rank.B,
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

  // Create exercises
  const exercises = await Promise.all([
    prisma.exercise.upsert({
      where: { name: "Bench Press" },
      update: {},
      create: { name: "Bench Press", category: "chest", muscleGroup: "Pectorals" },
    }),
    prisma.exercise.upsert({
      where: { name: "Squat" },
      update: {},
      create: { name: "Squat", category: "legs", muscleGroup: "Quadriceps" },
    }),
    prisma.exercise.upsert({
      where: { name: "Deadlift" },
      update: {},
      create: { name: "Deadlift", category: "back", muscleGroup: "Posterior Chain" },
    }),
    prisma.exercise.upsert({
      where: { name: "Pull Up" },
      update: {},
      create: { name: "Pull Up", category: "back", muscleGroup: "Latissimus Dorsi" },
    }),
    prisma.exercise.upsert({
      where: { name: "Overhead Press" },
      update: {},
      create: { name: "Overhead Press", category: "shoulders", muscleGroup: "Deltoids" },
    }),
    prisma.exercise.upsert({
      where: { name: "Barbell Row" },
      update: {},
      create: { name: "Barbell Row", category: "back", muscleGroup: "Rhomboids" },
    }),
    prisma.exercise.upsert({
      where: { name: "Dumbbell Curl" },
      update: {},
      create: { name: "Dumbbell Curl", category: "arms", muscleGroup: "Biceps" },
    }),
    prisma.exercise.upsert({
      where: { name: "Tricep Dip" },
      update: {},
      create: { name: "Tricep Dip", category: "arms", muscleGroup: "Triceps" },
    }),
    prisma.exercise.upsert({
      where: { name: "Plank" },
      update: {},
      create: { name: "Plank", category: "core", muscleGroup: "Core" },
    }),
    prisma.exercise.upsert({
      where: { name: "Running" },
      update: {},
      create: { name: "Running", category: "cardio", muscleGroup: "Full Body" },
    }),
    prisma.exercise.upsert({
      where: { name: "Incline Dumbbell Press" },
      update: {},
      create: { name: "Incline Dumbbell Press", category: "chest", muscleGroup: "Upper Pectorals" },
    }),
    prisma.exercise.upsert({
      where: { name: "Leg Press" },
      update: {},
      create: { name: "Leg Press", category: "legs", muscleGroup: "Quadriceps" },
    }),
  ]);

  // Create daily quests
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(23, 59, 59, 999);

  await prisma.quest.createMany({
    data: [
      {
        playerId: player.id,
        title: "Morning Warrior",
        description: "Complete your morning workout routine",
        type: QuestType.DAILY,
        difficulty: QuestDifficulty.C,
        status: QuestStatus.ACTIVE,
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
        type: QuestType.DAILY,
        difficulty: QuestDifficulty.D,
        status: QuestStatus.ACTIVE,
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
        type: QuestType.DAILY,
        difficulty: QuestDifficulty.E,
        status: QuestStatus.ACTIVE,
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
        type: QuestType.DAILY,
        difficulty: QuestDifficulty.D,
        status: QuestStatus.COMPLETED,
        xpReward: 75,
        statRewards: { discipline: 2, intelligence: 1 },
        targetCount: 1,
        currentCount: 1,
        dueDate: tomorrow,
        completedAt: new Date(),
      },
    ],
    skipDuplicates: true,
  });

  // Create weekly quests
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 999);

  await prisma.quest.createMany({
    data: [
      {
        playerId: player.id,
        title: "Iron Will",
        description: "Complete 5 gym workouts this week",
        type: QuestType.WEEKLY,
        difficulty: QuestDifficulty.B,
        status: QuestStatus.ACTIVE,
        xpReward: 500,
        statRewards: { strength: 5, health: 3 },
        targetCount: 5,
        currentCount: 2,
        dueDate: nextWeek,
      },
      {
        playerId: player.id,
        title: "The Grind",
        description: "Maintain all daily habits for 7 consecutive days",
        type: QuestType.WEEKLY,
        difficulty: QuestDifficulty.A,
        status: QuestStatus.ACTIVE,
        xpReward: 1000,
        statRewards: { discipline: 5, consistency: 5 },
        targetCount: 7,
        currentCount: 3,
        dueDate: nextWeek,
      },
    ],
    skipDuplicates: true,
  });

  // Create habits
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
        name: "Read 20 pages",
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
      {
        playerId: player.id,
        name: "No Sugar",
        description: "Avoid all added sugars",
        icon: "🚫",
        color: "#ef4444",
        xpReward: 40,
        statTarget: "health",
        statBoost: 1,
        streak: 2,
        longestStreak: 7,
        totalCompleted: 18,
      },
    ],
    skipDuplicates: true,
  });

  // Create skills
  await prisma.skill.createMany({
    data: [
      { name: "Iron Body", description: "Mastery of physical conditioning", icon: "🦾", category: "physical", maxLevel: 10 },
      { name: "Shadow Step", description: "Agility and speed training", icon: "👣", category: "physical", maxLevel: 10 },
      { name: "Monarch's Aura", description: "Leadership and charisma", icon: "👑", category: "social", maxLevel: 5 },
      { name: "Steel Mind", description: "Mental fortitude and focus", icon: "🧠", category: "mental", maxLevel: 10 },
      { name: "Mana Control", description: "Energy management and recovery", icon: "⚡", category: "mental", maxLevel: 8 },
    ],
    skipDuplicates: true,
  });

  // Add XP history
  await prisma.xPHistory.createMany({
    data: [
      { playerId: player.id, amount: 150, source: "quest", description: "Morning Warrior completed" },
      { playerId: player.id, amount: 50, source: "habit", description: "Cold Shower streak bonus" },
      { playerId: player.id, amount: 200, source: "workout", description: "Leg Day session" },
      { playerId: player.id, amount: 100, source: "quest", description: "Knowledge Seeker completed" },
      { playerId: player.id, amount: 75, source: "habit", description: "Morning Workout completed" },
      { playerId: player.id, amount: 500, source: "quest", description: "Weekly Iron Will bonus" },
      { playerId: player.id, amount: 35, source: "habit", description: "Reading session" },
    ],
    skipDuplicates: true,
  });

  // Add stat history (past 7 days)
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

  // Add achievements
  await prisma.achievement.createMany({
    data: [
      { playerId: player.id, title: "First Blood", description: "Complete your first quest", icon: "⚔️", rarity: "common" },
      { playerId: player.id, title: "Streak Hunter", description: "Maintain a 7-day streak", icon: "🔥", rarity: "rare" },
      { playerId: player.id, title: "Iron Will", description: "Complete 20 workouts", icon: "🏋️", rarity: "rare" },
      { playerId: player.id, title: "Shadow Ascendant", description: "Reach rank B", icon: "🌑", rarity: "epic" },
      { playerId: player.id, title: "The Beginning", description: "Create your hunter profile", icon: "🌟", rarity: "common" },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seed complete!");
  console.log("📧 Demo account: hunter@soloimprovent.com / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
