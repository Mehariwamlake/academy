import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    userId: v.string(), // clerkId
    email: v.string(),
    name: v.string(),
    isPro: v.boolean(),
    image: v.optional(v.string()),
    role: v.union(v.literal("candidate"), v.literal("interviewer"), v.literal("instructor")),
    proSince: v.optional(v.number()),
    CustomerId: v.optional(v.string()),
    OrderId: v.optional(v.string()),
  }).index("by_user_id", ["userId"]),

  codeExecutions: defineTable({
    userId: v.string(),
    language: v.string(),
    code: v.string(),
    output: v.optional(v.string()),
    error: v.optional(v.string()),
  }).index("by_user_id", ["userId"]),

  snippets: defineTable({
    userId: v.string(),
    title: v.string(),
    language: v.string(),
    code: v.string(),
    userName: v.string(), // store user's name for easy access
  }).index("by_user_id", ["userId"]),

  snippetComments: defineTable({
    snippetId: v.id("snippets"),
    userId: v.string(),
    userName: v.string(),
    content: v.string(), // This will store HTML content
  }).index("by_snippet_id", ["snippetId"]),

  stars: defineTable({
    userId: v.string(),
    snippetId: v.id("snippets"),
  })
    .index("by_user_id", ["userId"])
    .index("by_snippet_id", ["snippetId"])
    .index("by_user_id_and_snippet_id", ["userId", "snippetId"]),
  
    interviews: defineTable({
      title: v.string(),
      description: v.optional(v.string()),
      startTime: v.number(),
      endTime: v.optional(v.number()),
      status: v.string(),
      streamCallId: v.string(),
      candidateId: v.string(),
      interviewerIds: v.array(v.string()),
    })
      .index("by_candidate_id", ["candidateId"])
      .index("by_stream_call_id", ["streamCallId"]),
  
    comments: defineTable({
      content: v.string(),
      rating: v.number(),
      interviewerId: v.string(),
      interviewId: v.id("interviews"),
    }).index("by_interview_id", ["interviewId"]),
});
