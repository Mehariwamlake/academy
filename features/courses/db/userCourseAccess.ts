import { db } from "@/drizzle/db"
import {
  ProductTable,
  PurchaseTable,
  UserCourseAccessTable,
} from "@/drizzle/schema"

import { and, eq, inArray, isNull } from "drizzle-orm"
import { cacheDelete, cacheGet, cacheSet, getUserCourseAccessKey } from "./cache";


export async function getUserCourseAccess(userId: string) {
  const cacheKey = getUserCourseAccessKey(userId);

  // Check Redis cache first
  const cachedAccess = await cacheGet(cacheKey);
  if (cachedAccess) {
    console.log("Cache hit for user course access:", userId);
    return cachedAccess;
  }

  console.log("Cache miss. Fetching from database:", userId);
  const accesses = await db.query.UserCourseAccessTable.findMany({
    where: eq(UserCourseAccessTable.userId, userId),
  });

  // Store in cache
  await cacheSet(cacheKey, accesses);

  return accesses;
}

export async function addUserCourseAccess(
  { userId, courseIds }: { userId: string; courseIds: string[] },
  trx: Omit<typeof db, "$client"> = db
) {
  const accesses = await trx
    .insert(UserCourseAccessTable)
    .values(courseIds.map((courseId) => ({ userId, courseId })))
    .onConflictDoNothing()
    .returning();

  if (accesses.length > 0) {
    // Update cache
    await cacheSet(getUserCourseAccessKey(userId), accesses);
  }

  return accesses;
}

export async function revokeUserCourseAccess(
  { userId, productId }: { userId: string; productId: string },
  trx: Omit<typeof db, "$client"> = db
) {
  const validPurchases = await trx.query.PurchaseTable.findMany({
    where: and(eq(PurchaseTable.userId, userId), isNull(PurchaseTable.refundedAt)),
    with: {
      product: { with: { courseProducts: { columns: { courseId: true } } } },
    },
  });

  const refundPurchase = await trx.query.ProductTable.findFirst({
    where: eq(ProductTable.id, productId),
    with: { courseProducts: { columns: { courseId: true } } },
  });

  if (!refundPurchase) return;

  const validCourseIds = validPurchases.flatMap((p) =>
    p.product.courseProducts.map((cp) => cp.courseId)
  );

  const removeCourseIds = refundPurchase.courseProducts
    .flatMap((cp) => cp.courseId)
    .filter((courseId) => !validCourseIds.includes(courseId));

  const revokedAccesses = await trx
    .delete(UserCourseAccessTable)
    .where(and(eq(UserCourseAccessTable.userId, userId), inArray(UserCourseAccessTable.courseId, removeCourseIds)))
    .returning();

  if (revokedAccesses.length > 0) {
    // Remove from cache
    await cacheDelete(getUserCourseAccessKey(userId));
  }

  return revokedAccesses;
}