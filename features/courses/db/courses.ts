import { db } from "@/drizzle/db";
import { CourseTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm"
import { cacheGet, cacheSet, cacheDelete, getCourseCacheKey } from "./cache";

export async function getCourse(id: string) {
  const cacheKey = getCourseCacheKey(id);

  // Check Redis cache first
  const cachedCourse = await cacheGet(cacheKey);
  if (cachedCourse) {
    console.log("Cache hit for course:", id);
    return cachedCourse;
  }

  console.log("Cache miss. Fetching from database:", id);
  const course = await db.query.CourseTable.findFirst({
    where: eq(CourseTable.id, id),
  });

  if (course) {
    // Store in cache
    await cacheSet(cacheKey, course);
  }

  return course;
}

export async function insertCourse(data: typeof CourseTable.$inferInsert) {
  const [newCourse] = await db.insert(CourseTable).values(data).returning();
  if (!newCourse) throw new Error("Failed to create course");

  // Update cache
  await cacheSet(getCourseCacheKey(newCourse.id), newCourse);

  return newCourse;
}

export async function updateCourse(id: string, data: typeof CourseTable.$inferInsert) {
  const [updatedCourse] = await db.update(CourseTable).set(data).where(eq(CourseTable.id, id)).returning();
  if (!updatedCourse) throw new Error("Failed to update course");

  // Update cache
  await cacheSet(getCourseCacheKey(updatedCourse.id), updatedCourse);

  return updatedCourse;
}

export async function deleteCourse(id: string) {
  const [deletedCourse] = await db.delete(CourseTable).where(eq(CourseTable.id, id)).returning();
  if (!deletedCourse) throw new Error("Failed to delete course");

  // Remove from cache
  await cacheDelete(getCourseCacheKey(id));

  return deletedCourse;
}