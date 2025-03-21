// app/api/user/route.ts
import { NextResponse } from 'next/server'; // Use NextResponse for responses
import { UserTable } from "@/drizzle/schema";
import { deleteUser, insertUser, updateUser } from "@/features/user/db/users"; // Import your user service functions

// POST method (insert user)
export async function POST(req: Request) {
  try {
    const body = await req.json(); // Parse the request body as JSON
    const newUser = await insertUser(body as typeof UserTable.$inferInsert);
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error("Error inserting user:", error);
    return NextResponse.json({ message: "Failed to insert user" }, { status: 500 });
  }
}

// PUT method (update user)
export async function PUT(req: Request) {
  try {
    const body = await req.json(); // Parse the request body as JSON
    const { clerkUserId, data } = body;
    const updatedUser = await updateUser(clerkUserId, data);
    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({ message: "Failed to update user" }, { status: 500 });
  }
}

// DELETE method (delete user)
export async function DELETE(req: Request) {
  try {
    const body = await req.json(); // Parse the request body as JSON
    const { clerkUserId } = body;
    const deletedUser = await deleteUser({ clerkUserId });
    return NextResponse.json(deletedUser, { status: 200 });
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ message: "Failed to delete user" }, { status: 500 });
  }
}
