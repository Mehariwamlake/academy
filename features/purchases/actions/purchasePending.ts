"use server";
import { purchasePendingSchema } from "../schema/purchaseSchema"
import { insertPurchasePending } from "../db/purchases"
import { z } from "zod"

export async function createPurchasePending(unsafeData: z.infer<typeof purchasePendingSchema>) {
  try {
    const result = purchasePendingSchema.safeParse(unsafeData);

    if (!result.success) {
      console.error("Validation failed:", result.error);
      return {
        error: true,
        success: false,
        message: "There was an error creating your purchase",
      };
    }

    await insertPurchasePending(result.data);

    return {
      success: true,
      error: false,
      message: "Purchase created successfully",
    };
  } catch (err) {
    console.error("Error inserting purchase:", err);
    return {
      success: false,
      error: true,
      message: "Internal server error",
    };
  }
}
