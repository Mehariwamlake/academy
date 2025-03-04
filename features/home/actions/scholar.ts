"use server"

import { z } from "zod"
import { insertScholar } from "../db/scholar";
import { scholarSchema } from "../schemas/scholar";

export async function createScholar(
    unsafeData: z.infer<typeof scholarSchema>
){
    const { success, data } = scholarSchema.safeParse(unsafeData)

    if (!success){
        return { error: true, message: "There was an error creating your scholar" }
    }

    await insertScholar(data)

    return { error: false, message: "Successfully created your scholar" }
}