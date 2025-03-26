import { v } from "convex/values";
import { mutation } from "./_generated/server";

// Define the mutation
export const syncUser = mutation({
  args: {
    userId: v.string(),
    email: v.string(),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if the user already exists
    const existingUser = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("userId"), args.userId))
      .first();

    // If user exists, return early
    if (existingUser) return;

    // Insert the user into the database
    return await ctx.db.insert("users", {
      userId: args.userId,
      email: args.email,
      name: args.name,
      isPro: false,
      role: "candidate",
    });
  },
});
