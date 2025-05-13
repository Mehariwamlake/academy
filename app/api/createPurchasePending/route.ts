// app/api/createPurchasePending/route.ts
import { insertPurchasePending } from "@/features/purchases/db/purchases"
import { purchasePendingSchema } from "@/features/purchases/schema/purchaseSchema"
import { NextResponse } from "next/server"


export async function POST(req: Request) {
  try {
    const body = await req.json()
    const result = purchasePendingSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json({ success: false, error: true, message: "Invalid data" }, { status: 400 })
    }

    await insertPurchasePending(result.data)

    return NextResponse.json({ success: true, error: false, message: "Purchase created" })
  } catch (err) {
    console.error("API error:", err)
    return NextResponse.json({ success: false, error: true, message: "Server error" }, { status: 500 })
  }
}
