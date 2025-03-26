"use server"

import { z } from "zod"
import {
  insertProduct,
  updateProduct as updateProductDb,
  deleteProduct as deleteProductDb,
} from "@/features/products/db/products"
import { redirect } from "next/navigation"
import {
  canCreateProducts,
  canDeleteProducts,
  canUpdateProducts,
} from "../permissions/products"

import { productSchema } from "../schema/products"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"

export async function createProduct(unsafeData: z.infer<typeof productSchema>) {
  const { success, data } = productSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canCreateProducts({role: user?.role})) {
    return { error: true, message: "There was an error creating your product" }
  }

  await insertProduct({ ...data, price: data.price })

  redirect("/admin/products")
}

export async function updateProduct(
  id: string,
  unsafeData: z.infer<typeof productSchema>
) {
  const { success, data } = productSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canUpdateProducts({ role: user?.role})) {
    return { error: true, message: "There was an error updating your product" }
  }

  await updateProductDb(id, data)

  redirect("/admin/products")
}

export async function deleteProduct(id: string) {
  const user = await getCurrentUser()
  if (!canDeleteProducts({ role: user?.role})) {
    return { error: true, message: "Error deleting your product" }
  }

  await deleteProductDb(id)

  return { error: false, message: "Successfully deleted your product" }
}
