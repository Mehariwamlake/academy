import { PrismaClient } from "@prisma/client";

const prismaInstance = new PrismaClient();

export const db = (global as { prisma?: PrismaClient }).prisma || prismaInstance;

if (process.env.NODE_ENV !== "production") {
  (global as { prisma?: PrismaClient }).prisma = db;
}
