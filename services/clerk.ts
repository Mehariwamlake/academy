import { db } from "@/drizzle/db";
import { UserRole, UserTable } from "@/drizzle/schema";  // Use UserTableType for typing
import { auth, clerkClient } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cacheGet, cacheSet, cacheDelete } from "@/features/courses/db/cache";  // Assuming you have these methods available for Redis

const client = await clerkClient();

// Helper function to generate the Redis key for user data
function getUserCacheKey(userId: string) {
  return `user:${userId}`;
}

export async function getCurrentUser({ allData = false } = {}) {
  const { userId, sessionClaims, redirectToSignIn } = await auth();

  if (userId != null && sessionClaims.dbId == null) {
    console.log("Redirecting to syncUsers because dbId is missing");
    const isAlreadySynced = await checkUserSyncStatus(userId);
    console.log('chack synced user', isAlreadySynced)
    if (!isAlreadySynced) {
      redirect("/api/clerk/syncUsers");
    }
  }
  console.log("session: ", sessionClaims?.dbId)
  console.log("user id: ", userId)
  return {
    clerkUserId: userId,
    userId: sessionClaims?.dbId,
    role: sessionClaims?.role,
    user:
      allData && sessionClaims?.dbId != null
        ? await getUser(sessionClaims.dbId)  // Fetch user data with caching
        : undefined,
    redirectToSignIn,
  };
}

export function syncClerkUserMetadata(user: {
  id: string;
  clerkUserId: string;
  role: UserRole;
}) {
  return client.users.updateUserMetadata(user.clerkUserId, {
    publicMetadata: {
      dbId: user.id,
      role: user.role,
    },
  });
}

async function getUser(id: string) {
  const cacheKey = getUserCacheKey(id);

  // First, try to fetch the user data from Redis cache
  const cachedUser = await cacheGet<typeof UserTable>(cacheKey); // Use UserTableType for typing

  if (cachedUser) {
    console.log("Cache hit for user:", cachedUser);
    return cachedUser;
  }

  console.log("Cache miss for user:", id);

  // If not found in cache, fetch the user from the database
  const user = await db.query.UserTable.findFirst({
    where: eq(UserTable.id, id),  // Use UserTable (value) for querying
  });

  // If user is found, store it in Redis cache for future requests
  if (user) {
    await cacheSet(cacheKey, user, 3600);  // Cache for 1 hour
    console.log("User cached for:", id);
  }
  console.log("User can not cached for:", user);
  return user;
}

async function checkUserSyncStatus(userId: string): Promise<boolean> {
  // Query the database to check if the user exists and has a valid dbId
  const user = await db.query.UserTable.findFirst({
    where: eq(UserTable.clerkUserId, userId),
  });

  // If user exists and dbId is not null, return true (sync complete)
  if (user && user.clerkUserId) {
    return true;
  }

  // Otherwise, return false (sync incomplete)
  return false;
}