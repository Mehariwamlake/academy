import { Redis } from "@upstash/redis";

const redis = new Redis({
    url: process.env.UPSTASH_REDIS_URL!,
    token: process.env.UPSTASH_REDIS_TOKEN!,
});

const CACHE_TTL = 3600; // 1 hour expiration

export async function cacheGet<T>(key: string): Promise<T | null> {
    const data = await redis.get(key);
    console.log("Fetched from cache:", data);  // Log the raw data from Redis
    
    if (!data) {
      console.log("No data found for key:", key);
      return null;
    }
  
    // Check if the data is already an object, no need to parse it again
    if (typeof data === "object") {
      return data as T;
    }
  
    // If it's a string, try to parse it
    try {
      return JSON.parse(data as string) as T;
    } catch (error) {
      console.error("Error parsing Redis cache:", error);
      return null;
    }
  }
  

export async function cacheSet<T>(key: string, value: T, ttl = CACHE_TTL) {
    
    await redis.set(key, JSON.stringify(value), { ex: ttl });
}

export async function cacheDelete(key: string) {
    await redis.del(key);
}

export function getCourseCacheKey(courseId: string) {
    return `course:${courseId}`;
}

export function getUserCourseAccessKey(userId: string) {
    return `user_course_access:${userId}`;
}
