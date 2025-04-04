"use server";
import { purchasePendingSchema } from "../schema/purchaseSchema"
import { insertPurchasePending } from "../db/purchases"
import { z } from "zod"

export async function createPurchasePending(unsafeData: z.infer<typeof purchasePendingSchema>) {
    const { success, data } = purchasePendingSchema.safeParse(unsafeData);
  
    if (!success) {
      return { error: true, message: "There was an error creating your purchase", success: false };
    }
  
    await insertPurchasePending(data);
  
    // ✅ Always return an object with 'error' and 'message'
    return { success: true, error: false, message: "Purchase created successfully" };
  }
  
