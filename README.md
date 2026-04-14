# SoloImprovent — Level Up Your Life

A cinematic, mobile-first self-improvement web app inspired by the Solo Leveling manhwa. Turn real-life habits, quests, and workouts into a gamified RPG progression system.

---

## Overview

SoloImprovent transforms your daily self-improvement journey into an immersive RPG experience. Complete quests, build streaks, track workouts, and watch your Hunter rise through the ranks — from E-Rank all the way to S-Rank Shadow Monarch.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v3 + Framer Motion |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (JWT + Credentials) |
| State | Zustand (client) + React Query (server) |
| Charts | Recharts |
| Icons | Lucide React |

---

## Architecture

```
src/
├── app/
│   ├── (auth)/              # Login, Register pages
│   ├── (dashboard)/         # Authenticated app shell
│   │   ├── page.tsx         # Home/Dashboard
│   │   ├── quests/          # Quests & Habits tab
│   │   ├── stats/           # Analytics & Charts
│   │   ├── profile/         # Hunter profile
│   │   └── gym/             # Workout tracker
│   ├── api/                 # All API routes
│   │   ├── auth/            # NextAuth + register
│   │   ├── player/          # Player profile, XP history, stats
│   │   ├── quests/          # CRUD + complete + increment
│   │   ├── habits/          # CRUD + complete
│   │   ├── gym/             # Workout sessions, exercises, sets
│   │   ├── exercises/       # Exercise library
│   │   └── achievements/    # Achievement log
│   ├── layout.tsx           # Root layout with font + providers
│   └── globals.css          # Global styles + animations
│
├── components/
│   ├── ui/                  # GlowCard, XPBar, StatBar, RankBadge, Button, Input
│   ├── system/              # Level-up, Quest-complete, Achievement overlays
│   ├── navigation/          # BottomNav (mobile tab bar)
│   ├── quests/              # QuestCard
│   └── habits/              # HabitRow
│
├── hooks/                   # usePlayer, useQuests, useHabits, useGym
├── lib/                     # prisma.ts, auth.ts, xp.ts, api-helpers.ts
├── store/                   # Zustand stores (player, system events)
├── types/                   # Shared TypeScript types + rank/stat configs
└── utils/                   # cn(), format helpers
```

---

## Features

### Player System
- Level 1–100 with exponential XP scaling
- Rank progression: E → D → C → B → A → S
- Five attributes: Strength, Discipline, Consistency, Intelligence, Health
- Animated XP bar with glow effects
- Dynamic titles (Novice Hunter → Shadow Monarch)

### Quest System
- Daily, Weekly, Custom, and Special quests
- Difficulty tiers E–S with matching XP rewards
- Multi-step progress tracking (e.g. "drink 8 glasses of water")
- Auto-expiry with due dates

### Habit Tracker
- Daily check-off with tap interactions
- Streak tracking with bonus XP multipliers (1.25× at 3 days, up to 2× at 30+)
- Per-habit stat boosts on completion
- Color-coded icons with glow effects

### Gym Tracker
- Live workout session with stopwatch
- Full exercise library (chest, back, legs, shoulders, arms, core, cardio)
- Set logging with weight × reps
- Personal Record detection and highlighting
- XP calculation based on duration, exercise count, and PR bonuses

### Analytics Dashboard
- XP trends (area chart, last 7 days)
- Attribute radar chart
- Level growth over time (line chart)
- Detailed stat bars with animated fills

### System UI Overlays (Signature Feature)
- Full-screen animated overlay system:
  - **Level Up** — cyan glow burst with particles
  - **Rank Up** — gold glow with rank advancement text
  - **Quest Complete** — purple portal effect
  - **Achievement Unlocked** — trophy animation
  - **Workout Complete** — session summary
- Tap or press Escape/Space/Enter to dismiss

### Mobile-First Design
- Bottom navigation bar (Home, Quests, Stats, Profile)
- All tap targets ≥44px
- Thumb-friendly layouts
- Glassmorphism cards with glow effects
- PWA installable (manifest + meta tags)

---

## Setup Instructions

### Prerequisites
- Node.js 20+
- PostgreSQL database

### 1. Clone and Install

```bash
git clone <repo-url>
cd SoloImprovent
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/soloimprovent"
NEXTAUTH_SECRET="your-32-char-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a secret:
```bash
openssl rand -base64 32
```

### 3. Set Up Database

```bash
# Push schema to database
npm run db:push

# Generate Prisma client
npm run db:generate

# Seed with demo data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Demo Account

```
Email:    hunter@soloimprovent.com
Password: password123
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:push` | Push schema changes to DB |
| `npm run db:migrate` | Run migrations |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Open Prisma Studio |

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `void-500` | `#7920ff` | Primary purple / XP bar |
| `neon-blue` | `#00d4ff` | Accents, XP fill tip |
| `neon-gold` | `#ffd700` | Level-up, rank S |
| `shadow-dark` | `#0a0a0f` | App background |
| `shadow-card` | `#111128` | Card background |

### Rank Colors

| Rank | Color |
|---|---|
| E | Gray `#9ca3af` |
| D | Green `#22c55e` |
| C | Blue `#3b82f6` |
| B | Violet `#8b5cf6` |
| A | Amber `#f59e0b` |
| S | Red `#ef4444` |

### XP Scaling

```
XP required for level N = floor(100 × N^1.5)
Level 1 → 100 XP
Level 5 → 559 XP
Level 10 → 1,581 XP
Level 50 → 35,355 XP
```

---

## PWA Installation

The app is installable as a Progressive Web App on mobile:
1. Open in Chrome/Safari on your phone
2. Tap "Add to Home Screen"
3. Launch from home screen for the full native experience

---

## License

MIT
