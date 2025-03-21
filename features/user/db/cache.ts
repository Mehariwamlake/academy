// @/features/users/db/cache.ts

import { UserTable } from "@/drizzle/schema";

// Simple in-memory cache (this can be replaced with a more robust caching solution)
const userCache = new Map<string, typeof UserTable.$inferSelect>();

export function getUserIdTag(id: string): string {
  return `user_${id}`;  // Generates a unique key like "user_123"
}

export function setUserCache(id: string, userData: typeof UserTable.$inferSelect) {
  userCache.set(getUserIdTag(id), userData);
}

export function getUserFromCache(id: string) {
  return userCache.get(getUserIdTag(id)); // Fetches user from cache
}
