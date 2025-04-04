'use server'
import { db } from "@/drizzle/db"
import { PurchaseTable } from "@/drizzle/schema"
import { PurchasePendingTable } from "@/drizzle/schema/purchasePending"

import { eq } from "drizzle-orm"

export async function fetchPendingPurchases() {
  return await db
      .select()
      .from(PurchasePendingTable)
      .where(eq(PurchasePendingTable.status, "pending")); // ✅ Correct filtering
}
export async function insertPurchasePending(
    data: typeof PurchasePendingTable.$inferInsert
) {
    const [newPurchasePending] = await db
        .insert(PurchasePendingTable)
        .values(data)
        .returning()
    if (newPurchasePending == null) throw new Error("Failed to create scholar")

    return newPurchasePending

}
export async function insertPurchase(
  data: typeof PurchaseTable.$inferInsert,
  trx: Omit<typeof db, "$client"> = db
) {
  const details = data.productDetails

  const [newPurchase] = await trx
    .insert(PurchaseTable)
    .values({
      ...data,
      productDetails: {
        name: details.name,
        description: details.description,
        imageUrl: details.imageUrl,
      },
    })
    .onConflictDoNothing()
    .returning()

  if (newPurchase != null) 

  return newPurchase
}

export async function updatePurchase(
  id: string,
  data: Partial<typeof PurchaseTable.$inferInsert>,
  trx: Omit<typeof db, "$client"> = db
) {
  const details = data.productDetails

  const [updatedPurchase] = await trx
    .update(PurchaseTable)
    .set({
      ...data,
      productDetails: details
        ? {
            name: details.name,
            description: details.description,
            imageUrl: details.imageUrl,
          }
        : undefined,
    })
    .where(eq(PurchaseTable.id, id))
    .returning()
  if (updatedPurchase == null) throw new Error("Failed to update purchase")



  return updatedPurchase
}
