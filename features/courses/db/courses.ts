import { db } from "@/drizzle/db";
import { CourseTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm"
import { getCourseIdTag, revalidateCourseCache } from "./cache/courseCache";



export async function insertCourse(data: typeof CourseTable.$inferInsert) {
    const [newCourse] = await db.insert(CourseTable).values(data).returning()
    if (newCourse == null) throw new Error("Failed to create course")
    
  // Cache course data in localStorage
  localStorage.setItem(getCourseIdTag(newCourse.id), JSON.stringify(newCourse));

  revalidateCourseCache(newCourse.id);
    return newCourse
  }
  
  export async function updateCourse(
    id: string,
    data: typeof CourseTable.$inferInsert
  ) {
    const [updatedCourse] = await db
      .update(CourseTable)
      .set(data)
      .where(eq(CourseTable.id, id))
      .returning()
    if (updatedCourse == null) throw new Error("Failed to update course")
    
   // Update cache
   localStorage.setItem(getCourseIdTag(updatedCourse.id), JSON.stringify(updatedCourse));

   revalidateCourseCache(updatedCourse.id);
    return updatedCourse
  }
  
  export async function deleteCourse(id: string) {
    const [deletedCourse] = await db
      .delete(CourseTable)
      .where(eq(CourseTable.id, id))
      .returning()
    if (deletedCourse == null) throw new Error("Failed to delete course")
  
  // Remove course from cache
  localStorage.removeItem(getCourseIdTag(deletedCourse.id));

  revalidateCourseCache(deletedCourse.id);
    return deletedCourse
  }
  