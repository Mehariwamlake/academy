'use server'
import { db } from "@/drizzle/db"
import { ScholarTable } from "@/drizzle/schema"
import { eq } from "drizzle-orm"


export async function fetchAllScholars() {
    return await db
      .select()
      .from(ScholarTable); // Fetch all rows without filtering
  }
  
  

export async function insertScholar(
    data: typeof ScholarTable.$inferInsert
) {
    const [newScholar] = await db
        .insert(ScholarTable)
        .values(data)
        .returning()
    if (newScholar == null) throw new Error("Failed to create scholar")

    return newScholar

}