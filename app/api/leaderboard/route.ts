import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/clerk-sdk-node";  // Ensure Clerk is set up correctly

// Handler for GET requests to /api/leaderboard
export async function GET() {
  try {
    // Assuming you are fetching all users with their public XP data
    const users = await clerkClient.users.getUserList({
      limit: 10, // Limit the number of users to show
    });

    // Extract XP from the users
    const leaderboard = users.data.map((user) => ({
      id: user.id,
      name: user.username, // Adjust if you need to pull name differently
      xp: parseInt(String(user.publicMetadata.xp || "0"), 10), // Convert XP to number
    }));

    // Sort by XP in descending order
    leaderboard.sort((a, b) => b.xp - a.xp);

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return NextResponse.json({ message: "Failed to fetch leaderboard" }, { status: 500 });
  }
}
