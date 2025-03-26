import { db } from "@/drizzle/db";
import { UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cacheGet, cacheSet, cacheDelete} from "./cache";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";


function getUserCacheKey(userId: string) {
  return `user:${userId}`;
}

// Fetch user from Redis or database
export async function getUser() {
  const usera = await getCurrentUser();
  const userId = usera?.id
  if (!userId) {
    console.log("No authenticated user found.");
    return null;
  }
  const cacheKey = getUserCacheKey(userId);

  // Try Redis first
  const cachedUser = await cacheGet(cacheKey);
  

  
  if (cachedUser){ 
    console.log("Cache hit for user:", userId);
    return cachedUser;
  }
  console.log("Cache miss. Fetching from database:", userId);
  // If not found, fetch from DB
  const user = await db.query.UserTable.findFirst({
    where: (users, { eq }) => eq(users.id, userId),
  });
  console.log("user database:", user);
  // Store in cache
  if (user) {
    await cacheSet(cacheKey, user);
  }

  return user;
}

// Insert user and cache result
export async function insertUser(data: typeof UserTable.$inferInsert) {
  const [newUser] = await db
    .insert(UserTable)
    .values(data)
    .returning()
    .onConflictDoUpdate({
      target: [UserTable.id],
      set: data,
    });

  if (!newUser) throw new Error("Failed to create user");

  // Cache new user
  await cacheSet(getUserCacheKey(newUser.id), newUser);

  return newUser;
}

// Update user and refresh cache
export async function updateUser(
  { clerkUserId }: { clerkUserId: string },
  data: Partial<typeof UserTable.$inferInsert>
) {
  const [updatedUser] = await db
    .update(UserTable)
    .set(data)
    .where(eq(UserTable.id, clerkUserId))
    .returning();

  if (!updatedUser) throw new Error("Failed to update user");

  // Update cache
  await cacheSet(getUserCacheKey(updatedUser.id), updatedUser);

  return updatedUser;
}

// Delete user and remove from cache
export async function deleteUser({ clerkUserId }: { clerkUserId: string }) {
  const [deletedUser] = await db
    .update(UserTable)
    .set({
     
      email: "redacted@deleted.com",
      name: "Deleted User",
      id: "deleted",
      role: 'user',
    })
    .where(eq(UserTable.id, clerkUserId))
    .returning();

  if (!deletedUser) throw new Error("Failed to delete user");

  // Remove user from cache
  await cacheDelete(getUserCacheKey(deletedUser.id));

  return deletedUser;
}
