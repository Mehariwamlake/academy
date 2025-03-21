export const runtime = "nodejs";

import { insertUser } from "@/features/user/db/users"
import { syncClerkUserMetadata } from "@/services/clerk"
import { currentUser } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const user = await currentUser()

  if (user == null) return new Response("User not found", { status: 500 })
  if (user.fullName == null) {
    return new Response("User name missing", { status: 500 })
  }
  if (user.primaryEmailAddress?.emailAddress == null) {
    return new Response("User email missing", { status: 500 })
  }

  const dbUser = await insertUser({
    clerkUserId: user.id,
    name: user.fullName,
    email: user.primaryEmailAddress.emailAddress,
    imageUrl: user.imageUrl,
    role: user.publicMetadata.role ?? "user",
  })

  await syncClerkUserMetadata(dbUser)

  return new Response(JSON.stringify({ message: "User synced successfully", user: dbUser }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}