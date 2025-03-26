"use server"

import { z } from "zod"
import { courseSchema } from "../schemas/courses"
import { redirect } from "next/navigation"

import {
  canCreateCourses,
  canDeleteCourses,
  canUpdateCourses,
} from "../permissions/courses"
import {
  insertCourse,
  deleteCourse as deleteCourseDB,
  updateCourse as updateCourseDb,
} from "../db/courses"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"

export async function createCourse(unsafeData: z.infer<typeof courseSchema>) {
  const { success, data } = courseSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canCreateCourses({ role: user?.role})) {
    return { error: true, message: "There was an error creating your course" }
  }

  const course = await insertCourse(data)

  redirect(`/admin/courses/${course.id}/edit`)
}

export async function updateCourse(
  id: string,
  unsafeData: z.infer<typeof courseSchema>
) {
  const { success, data } = courseSchema.safeParse(unsafeData)
  const user = await getCurrentUser()
  if (!success || !canUpdateCourses({ role: user?.role})) {
    return { error: true, message: "There was an error updating your course" }
  }

  await updateCourseDb(id, data)

  return { error: false, message: "Successfully updated your course" }
}

export async function deleteCourse(id: string) {
  const user = await getCurrentUser()
  if (!canDeleteCourses({ role: user?.role})) {
    return { error: true, message: "Error deleting your course" }
  }

  await deleteCourseDB(id)

  return { error: false, message: "Successfully deleted your course" }
}
