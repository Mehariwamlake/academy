
import { z } from "zod"

export const purchasePendingSchema = z.object({
  userId: z.string().min(1, "Required"),
  price: z.number().int().nonnegative(),
  productId: z.string().min(1, "Required"),
  trx: z.string().min(1, "Required"),
  status: z.string().optional(),

})
