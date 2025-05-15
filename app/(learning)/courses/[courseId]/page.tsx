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
    <div className="container mx-auto px-6 lg:px-12 py-12 w-full">
      {/* Course Header */}
      <div className="relative bg-gradient-to-r from-gray-100 to-gray-200 dark:from-[#1e1e2e] dark:to-[#313244] p-10 rounded-xl shadow-xl transition-colors duration-300">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/20 rounded-xl" />

        <div className="relative z-10 text-center lg:text-left">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{course.name}</h1>
            <div className="flex items-center justify-center gap-4 text-gray-600 dark:text-gray-400 text-sm mt-2">
              <span>{lessonCount} lessons</span>
              <span>Beginner</span>
            </div>
            <p className="mt-4 text-gray-700 dark:text-gray-300">{course.description}</p>
            <Button className="mt-6 bg-green-500 hover:bg-green-600 text-white">
              START COURSE
            </Button>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
        {/* Main Lessons Section */}
        <div className="lg:col-span-2">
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
