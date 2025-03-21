import { db } from "@/drizzle/db"
import { UserRole, UserTable } from "@/drizzle/schema"
import { getUserFromCache, getUserIdTag, setUserCache } from "@/features/user/db/cache"

import { auth, clerkClient } from "@clerk/nextjs/server"
import { eq } from "drizzle-orm"

import { redirect } from "next/navigation"

const client = await clerkClient

export async function getCurrentUser({ allData = false } = {}) {
  const { userId, sessionClaims, redirectToSignIn } = auth()
  

  if (userId != null && sessionClaims.dbId == null) {
    redirect("/api/clerk/syncUsers")
  }

  return {
    clerkUserId: userId,
    userId: sessionClaims?.dbId,
    role: sessionClaims?.role,
    user:
      allData && sessionClaims?.dbId != null
        ? await getUser(sessionClaims.dbId)
        : undefined,
    redirectToSignIn,
  }
}

export function syncClerkUserMetadata(user: {
  id: string
  clerkUserId: string
  role: UserRole
}) {
  return client.users.updateUserMetadata(user.clerkUserId, {
    publicMetadata: {
      dbId: user.id,
      role: user.role,
    },
  })
}

// Fetch user from cache or database
async function getUser(id: string) {
  // Check if user is already in the cache
  const cachedUser = getUserFromCache(id);
  if (cachedUser) {
    return cachedUser; // Return cached user
  }

  // If not in cache, query the database
  const user = await db.query.UserTable.findFirst({
    where: eq(UserTable.id, id),
  });

  // Cache the fetched user for future requests
  if (user) {
    setUserCache(id, user);
  }

  return user;
}