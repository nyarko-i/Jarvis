// ============================================
// lib/prisma.ts
// This file creates ONE shared database connection
// for the entire app. We reuse the same connection
// instead of creating a new one on every request —
// this is important for performance and stability.
// ============================================

import { PrismaClient } from "@prisma/client";

// This trick prevents creating too many connections
// during development when Next.js hot-reloads the server.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}