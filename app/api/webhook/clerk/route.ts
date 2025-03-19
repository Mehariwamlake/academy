import { env } from "@/data/env/server";
import { deleteUser, insertUser, updateUser } from "@/features/user/db/users";
import { syncClerkUserMetadata } from "@/services/clerk";
import { WebhookEvent } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import { Webhook } from "svix";

export async function POST(req: Request) {
  try {
    const headerPayload = await headers();
    const svixId = headerPayload.get("svix-id");
    const svixTimestamp = headerPayload.get("svix-timestamp");
    const svixSignature = headerPayload.get("svix-signature");

    if (!svixId || !svixTimestamp || !svixSignature) {
      console.error("Missing Svix headers:", { svixId, svixTimestamp, svixSignature });
      return new Response("Error: Missing Svix headers", { status: 400 });
    }

    const payload = await req.json();
    const body = JSON.stringify(payload);
    console.log("Received Webhook Payload:", payload);

    const wh = new Webhook(env.CLERK_WEBHOOK);
    let event: WebhookEvent;

    try {
      event = wh.verify(body, {
        "svix-id": svixId,
        "svix-timestamp": svixTimestamp,
        "svix-signature": svixSignature,
      }) as WebhookEvent;
    } catch (err) {
      console.error("Error verifying Clerk Webhook:", err);
      return new Response("Error: Webhook verification failed", { status: 400 });
    }

    console.log("Processing Clerk Event:", event.type);

    switch (event.type) {
      case "user.created":
      case "user.updated": {
        const email = event.data.email_addresses.find(
          (email) => email.id === event.data.primary_email_address_id
        )?.email_address;
        const name = `${event.data.first_name ?? ""} ${event.data.last_name ?? ""}`.trim();
        const role = event.data.public_metadata?.role || "user"; // Default to "user"

        if (!email) {
          console.error("User has no email:", event.data);
          return new Response("Error: No email", { status: 400 });
        }
        if (!name) {
          console.error("User has no name:", event.data);
          return new Response("Error: No name", { status: 400 });
        }

        if (event.type === "user.created") {
          const user = await insertUser({
            clerkUserId: event.data.id,
            email,
            name,
            imageUrl: event.data.image_url,
            role,
          });

          if (!user) {
            console.error("Failed to insert user:", event.data);
            return new Response("Error: User insert failed", { status: 500 });
          }

          console.log("Inserted user:", user);

          try {
            await syncClerkUserMetadata({
              id: user.id,
              clerkUserId: user.clerkUserId,
              role: user.role,
            });
            console.log("Clerk metadata synced successfully.");
          } catch (err) {
            console.error("Error syncing Clerk metadata:", err);
          }
        } else {
          const updated = await updateUser(
            { clerkUserId: event.data.id },
            {
              email,
              name,
              imageUrl: event.data.image_url,
              role,
            }
          );

          if (!updated) {
            console.error("Failed to update user:", event.data);
            return new Response("Error: User update failed", { status: 500 });
          }

          console.log("Updated user:", updated);
        }
        break;
      }
      case "user.deleted": {
        if (event.data.id) {
          const deleted = await deleteUser({ clerkUserId: event.data.id });
          console.log("Deleted user:", deleted);
        }
        break;
      }
      default:
        console.warn("Unhandled Clerk event type:", event.type);
    }

    return new Response("Webhook processed successfully", { status: 200 });
  } catch (err) {
    console.error("Unexpected error in Clerk webhook:", err);
    return new Response("Internal Server Error", { status: 500 });
  }
}
