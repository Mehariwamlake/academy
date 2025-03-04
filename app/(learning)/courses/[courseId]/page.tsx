import NotFoundPage from "@/app/_not-found/page"
import { PageHeader } from "@/components/PageHeader"
import Preview from "@/components/Preview"
import { db } from "@/drizzle/db"
import { CourseTable } from "@/drizzle/schema"


import { eq } from "drizzle-orm"



export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const course = await getCourse(courseId)

  if (course == null) return NotFoundPage()

  return (
    <div className="my-6 container">
      <PageHeader className="mb-2" title={course.name} />
      
      <Preview value={course.description!} />
    </div>
  )
}

async function getCourse(id: string) {
 
 
  return db.query.CourseTable.findFirst({
    columns: { id: true, name: true, description: true },
    where: eq(CourseTable.id, id),
  })
}
