"use server";


import { getCurrentUser } from "@/features/auth/nextjs/currentUser";
import { StreamClient } from "@stream-io/node-sdk";


export const streamTokenProvider = async () => {
  try {
    const user = await getCurrentUser();
    const userId = user?.id
    console.log("DEBUG: userId result:", userId);

    if (!userId) throw new Error("User not authenticated");

    if (!process.env.NEXT_PUBLIC_STREAM_API_KEY || !process.env.STREAM_SECRET_KEY) {
      throw new Error("Stream API keys are missing");
    }

    console.log("DEBUG: Initializing Stream client...");

    const streamClient = new StreamClient(
      process.env.NEXT_PUBLIC_STREAM_API_KEY!,
      process.env.STREAM_SECRET_KEY!
    );

    console.log("DEBUG: Generating Stream token for user:", userId);

    const token = streamClient.generateUserToken({ user_id: userId });


    console.log("DEBUG: Token generated successfully:", token);

    return token;
  } catch (error) {
    console.error("Error in streamTokenProvider:", error);
    throw new Error("Failed to generate Stream token.");
  }
};
