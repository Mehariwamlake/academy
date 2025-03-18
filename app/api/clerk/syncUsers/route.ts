import { insertUser } from "@/features/user/db/users"
import { syncClerkUserMetadata } from "@/services/clerk"
import { currentUser } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server";

export async function GET(request: Request) {
  const { userId } = auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const user = await currentUser(); // fetch full user details

  if (!user?.fullName || !user?.primaryEmailAddress?.emailAddress) {
    return new Response("User details missing", { status: 400 });
  }

  const dbUser = await insertUser({
    clerkUserId: user.id,
    name: user.fullName,
    email: user.primaryEmailAddress.emailAddress,
    imageUrl: user.imageUrl,
    role: user.publicMetadata.role ?? "user",
  });

  if (dbUser) {
    await syncClerkUserMetadata({
      id: dbUser.id,
      clerkUserId: dbUser.clerkUserId,
      role: dbUser.role,
    });
  }

  return NextResponse.redirect(request.headers.get("referer") ?? "/");
}
