import { NextApiRequest, NextApiResponse } from 'next';
import { UserTable } from "@/drizzle/schema";
import { deleteUser, insertUser, updateUser } from '../db/users';

// API handler to handle different HTTP methods
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'POST':  // Insert user
        const newUser = await insertUser(req.body as typeof UserTable.$inferInsert);
        return res.status(201).json(newUser);

      case 'PUT':  // Update user
        const updatedUser = await updateUser(req.body.clerkUserId, req.body.data);
        return res.status(200).json(updatedUser);

      case 'DELETE':  // Delete user
        const deletedUser = await deleteUser(req.body.clerkUserId);
        return res.status(200).json(deletedUser);

      default:
        return res.status(405).json({ message: 'Method Not Allowed' });
    }
  } catch (error) {
    console.error("Error in user API route:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
