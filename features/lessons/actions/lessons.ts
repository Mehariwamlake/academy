"use server"

import { z } from "zod"
import { lessonSchema } from "../schemas/lessons"

import {
  canCreateLessons,
  canDeleteLessons,
  canUpdateLessons,
} from "../permissions/lessons"
import {
  getNextCourseLessonOrder,
  insertLesson,
  updateLesson as updateLessonDb,
  deleteLesson as deleteLessonDb,
  updateLessonOrders as updateLessonOrdersDb,
} from "../db/lessons"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"

export async function createLesson(unsafeData: z.infer<typeof lessonSchema>) {
  const { success, data } = lessonSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canCreateLessons({role: user?.role})) {
    return { error: true, message: "There was an error creating your lesson" }
  }

  const order = await getNextCourseLessonOrder(data.sectionId)

  await insertLesson({ ...data, order })

  return { error: false, message: "Successfully created your lesson" }
}

export async function updateLesson(
  id: string,
  unsafeData: z.infer<typeof lessonSchema>
) {
  const { success, data } = lessonSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canUpdateLessons({ role: user?.role})) {
    return { error: true, message: "There was an error updating your lesson" }
  }

  await updateLessonDb(id, data)

  return { error: false, message: "Successfully updated your lesson" }
}

export async function deleteLesson(id: string) {
  const user = await getCurrentUser()
  if (!canDeleteLessons({ role: user?.role})) {
    return { error: true, message: "Error deleting your lesson" }
  }

  await deleteLessonDb(id)

  return { error: false, message: "Successfully deleted your lesson" }
}

export async function updateLessonOrders(lessonIds: string[]) {
  const user = await getCurrentUser()
  if (lessonIds.length === 0 || !canUpdateLessons({ role: user?.role})) {
    return { error: true, message: "Error reordering your lessons" }
  }

  await updateLessonOrdersDb(lessonIds)

  return { error: false, message: "Successfully reordered your lessons" }
}
