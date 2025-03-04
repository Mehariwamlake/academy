import { db } from "@/drizzle/db"
import { ScholarTable } from "@/drizzle/schema"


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