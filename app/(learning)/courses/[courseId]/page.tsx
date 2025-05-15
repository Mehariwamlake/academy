import NotFoundPage from "@/app/_not-found/page"

import { db } from "@/drizzle/db"
import { CourseSectionTable, CourseTable, LessonTable, UserLessonCompleteTable } from "@/drizzle/schema"


import { asc, eq } from "drizzle-orm"
import { Suspense } from "react"
import { CoursePageClient } from "./_client"
import { wherePublicCourseSections } from "@/features/courseSections/permissions/sections"
import { wherePublicLessons } from "@/features/lessons/permissions/lessons"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"
import { Button } from "@/components/ui/button"
import { sumArray } from "@/lib/sumArray"
import { notFound } from "next/navigation"

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params

  const course = await getCourse(courseId)
  if (course == null) return notFound()
  const lessonCount = sumArray(course.courseSections, s => s.lessons.length)


  if (course == null) return NotFoundPage()

  return (
   <div className="container mx-auto px-12 lg:px-24 py-20 w-full max-w-screen-2xl">
  {/* Course Header */}
  <div className="relative bg-gradient-to-r from-indigo-50 to-indigo-100 dark:from-[#13131d] dark:to-[#15161f] p-16 rounded-3xl shadow-2xl transition-colors duration-500">
    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-300 via-indigo-600 to-indigo-400 opacity-20 dark:opacity-30 rounded-3xl blur-xl" />
    <div className="relative z-10 text-center lg:text-left max-w-6xl mx-auto">
      <h1 className="text-5xl lg:text-6xl font-extrabold text-indigo-900 dark:text-indigo-200 tracking-tight">
        {course.name}
      </h1>
      <div className="flex items-center justify-center lg:justify-start gap-8 text-indigo-600 dark:text-indigo-400 text-base lg:text-lg mt-4 font-medium uppercase tracking-wider">
        <span>{lessonCount} lessons</span>
        <span>Beginner</span>
      </div>
      <p className="mt-8 text-indigo-800 dark:text-indigo-300 max-w-4xl mx-auto lg:mx-0 leading-relaxed text-lg lg:text-xl">
        {course.description}
      </p>
      <Button
        asChild
        className="mt-10 px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-xl transition duration-300 text-lg"
      >
        <a href="#">START COURSE</a>
      </Button>
    </div>
  </div>

  {/* Course Content */}
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mt-20">
    {/* Main Lessons Section */}
    <div className="lg:col-span-3 bg-white dark:bg-[#25273c] rounded-2xl shadow-xl p-12 transition-colors duration-300 min-h-[600px]">
      <Suspense fallback={<CoursePageClient course={mapCourse(course, [])} />}>
        <SuspenseBoundary course={course} />
      </Suspense>
    </div>
  </div>
</div>


  )
}



async function getCourse(id: string) {


  return db.query.CourseTable.findFirst({
    where: eq(CourseTable.id, id),
    columns: { id: true, name: true, description: true },
    with: {
      courseSections: {
        orderBy: asc(CourseSectionTable.order),
        where: wherePublicCourseSections,
        columns: { id: true, name: true },
        with: {
          lessons: {
            orderBy: asc(LessonTable.order),
            where: wherePublicLessons,
            columns: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  })
}

async function SuspenseBoundary({
  course,
}: {
  course: {
    name: string
    id: string
    courseSections: {
      name: string
      id: string
      lessons: {
        name: string
        id: string
      }[]
    }[]
  }
}) {
  const user = await getCurrentUser()
  const completedLessonIds =
    user!.id == null ? [] : await getCompletedLessonIds(user!.id)

  return <CoursePageClient course={mapCourse(course, completedLessonIds)} />
}

async function getCompletedLessonIds(userId: string) {


  const data = await db.query.UserLessonCompleteTable.findMany({
    columns: { lessonId: true },
    where: eq(UserLessonCompleteTable.userId, userId),
  })

  return data.map(d => d.lessonId)
}

function mapCourse(
  course: {
    name: string
    id: string
    courseSections: {
      name: string
      id: string
      lessons: {
        name: string
        id: string
      }[]
    }[]
  },
  completedLessonIds: string[]
) {
  return {
    ...course,
    courseSections: course.courseSections.map(section => {
      return {
        ...section,
        lessons: section.lessons.map(lesson => {
          return {
            ...lesson,
            isComplete: completedLessonIds.includes(lesson.id),
          }
        }),
      }
    }),
  }
}

