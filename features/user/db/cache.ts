import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

const CACHE_TTL = 3600; // 1 hour

export async function cacheGet<T>(key: string): Promise<T | null> {
  const data = await redis.get(key);
  
  if (!data) return null; // Return null if no data is found

  try {
    return JSON.parse(data as string) as T; // Ensure it's parsed as a string
  } catch (error) {
    console.error("Error parsing Redis data:", error);
    return null;
  }
}

export async function cacheSet<T>(key: string, value: T, ttl = CACHE_TTL) {
  await redis.set(key, JSON.stringify(value), { ex: ttl });
}

export async function cacheDelete(key: string) {
  await redis.del(key);
}

export function getUserCacheKey(userId: string) {
  return `user:${userId}`;
}
