import { db } from "@/drizzle/db";
import { UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cacheGet, cacheSet, cacheDelete, getUserCacheKey } from "./cache";

// Fetch user from Redis or database
export async function getUser(id: string) {
  const cacheKey = getUserCacheKey(id);

  // Try Redis first
  const cachedUser = await cacheGet(cacheKey);
  

  
  if (cachedUser){ 
    console.log("Cache hit for user:", id);
    return cachedUser;
  }
  console.log("Cache miss. Fetching from database:", id);
  // If not found, fetch from DB
  const user = await db.query.UserTable.findFirst({
    where: (users, { eq }) => eq(users.clerkUserId, id),
  });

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
      target: [UserTable.clerkUserId],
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
    .where(eq(UserTable.clerkUserId, clerkUserId))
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
      deletedAt: new Date(),
      email: "redacted@deleted.com",
      name: "Deleted User",
      clerkUserId: "deleted",
      imageUrl: null,
    })
    .where(eq(UserTable.clerkUserId, clerkUserId))
    .returning();

  if (!deletedUser) throw new Error("Failed to delete user");

  // Remove user from cache
  await cacheDelete(getUserCacheKey(deletedUser.id));

  return deletedUser;
}
