import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
    // Required for serverless environments (Vercel) to avoid connection exhaustion.
    // If using Neon, append ?pgbouncer=true&connection_limit=1 to DATABASE_URL instead.
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  });
}

// In development: reuse the client across hot-reloads to avoid too many connections.
// In production (Vercel serverless): each function invocation gets a fresh client,
// which is correct — the connection is closed after the request.
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
