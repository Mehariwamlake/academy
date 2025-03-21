
import { PageHeader } from "@/components/PageHeader"
import Preview from "@/components/Preview"
import {
  SkeletonArray,
  SkeletonButton,
  SkeletonText,
} from "@/components/Skeleton"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { db } from "@/drizzle/db"
import {
  CourseSectionTable,
  CourseTable,
  LessonTable,
  UserCourseAccessTable,
  UserLessonCompleteTable,
} from "@/drizzle/schema"
import { getUserCourseAccessUserTag } from "@/features/courses/db/cache/userCourseCache"

import { wherePublicCourseSections } from "@/features/courseSections/permissions/sections"

import { wherePublicLessons } from "@/features/lessons/permissions/lessons"
import { formatPlural } from "@/lib/formats"
import { getCurrentUser } from "@/services/clerk"
import { and, countDistinct, eq } from "drizzle-orm"


import Link from "next/link"
import {Key, Suspense } from "react"

export default function CoursesPage() {
  return (
    <div className="container my-6">
      <PageHeader title="My Courses" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <Suspense
          fallback={
            <SkeletonArray amount={3}>
              <SkeletonCourseCard />
            </SkeletonArray>
          }
        >
          <CourseGrid />
        </Suspense>
      </div>
    </div>
  )
}

async function CourseGrid() {
  const { userId, redirectToSignIn } = await getCurrentUser()
  if (userId == null) return redirectToSignIn()

  const courses = await getUserCourses(userId)

  if (courses.length === 0) {
    return (
      <div className="flex flex-col gap-2 items-start">
        You have no courses yet
        <Button asChild size="lg">
          <Link href="/">Browse Courses</Link>
        </Button>
      </div>
    )
  }

  return courses.map((course: { id: Key | null | undefined; name: string ; sectionsCount: number; lessonsCount: number; description: string ; lessonsComplete: number }) => (
    <Card key={course.id} className="overflow-hidden flex flex-col">
      <CardHeader>
        <CardTitle>{course.name}</CardTitle>
        <CardDescription>
          {formatPlural(course.sectionsCount, {
            plural: "sections",
            singular: "section",
          })}{" "}
          •{" "}
          {formatPlural(course.lessonsCount, {
            plural: "lessons",
            singular: "lesson",
          })}
        </CardDescription>
      </CardHeader>
      <CardContent className="line-clamp-3" title={course.description}>
        <Preview value={course.description!} />
      </CardContent>
      <div className="flex-grow" />
      <CardFooter>
        <Button asChild>
          <Link href={`/courses/${course.id}`}>View Course</Link>
        </Button>
      </CardFooter>
      <div
        className="bg-accent h-2 -mt-2"
        style={{
          width: `${(course.lessonsComplete / course.lessonsCount) * 100}%`,
        }}
      />
    </Card>
  ))
}

function SkeletonCourseCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <SkeletonText className="w-3/4" />
        </CardTitle>
        <CardDescription>
          <SkeletonText className="w-1/2" />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SkeletonText rows={3} />
      </CardContent>
      <CardFooter>
        <SkeletonButton />
      </CardFooter>
    </Card>
  )
}

async function getUserCourses(userId: string) {
  const cacheKey = getUserCourseAccessUserTag(userId)

  // Check if we're on the client-side and localStorage is available
  if (typeof window !== 'undefined') {
    try {
      const cachedCourses = localStorage.getItem(cacheKey)
      if (cachedCourses) return JSON.parse(cachedCourses)
    } catch (error) {
      console.error("Error reading from localStorage:", error)
    }
  }

  // Fetch from DB if not in cache
  const courses = await db
    .select({
      id: CourseTable.id,
      name: CourseTable.name,
      description: CourseTable.description,
      sectionsCount: countDistinct(CourseSectionTable.id),
      lessonsCount: countDistinct(LessonTable.id),
      lessonsComplete: countDistinct(UserLessonCompleteTable.lessonId),
    })
    .from(CourseTable)
    .leftJoin(
      UserCourseAccessTable,
      and(eq(UserCourseAccessTable.courseId, CourseTable.id), eq(UserCourseAccessTable.userId, userId))
    )
    .leftJoin(CourseSectionTable, and(eq(CourseSectionTable.courseId, CourseTable.id), wherePublicCourseSections))
    .leftJoin(LessonTable, and(eq(LessonTable.sectionId, CourseSectionTable.id), wherePublicLessons))
    .leftJoin(
      UserLessonCompleteTable,
      and(eq(UserLessonCompleteTable.lessonId, LessonTable.id), eq(UserLessonCompleteTable.userId, userId))
    )
    .orderBy(CourseTable.name)
    .groupBy(CourseTable.id);

  // Cache courses in localStorage if fetched from DB
  if (typeof window !== 'undefined' && courses.length > 0) {
    localStorage.setItem(cacheKey, JSON.stringify(courses));
  }
  // Cache courses in localStorage if fetched from DB
  if (typeof window !== 'undefined' && courses.length > 0) {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(courses))
    } catch (error) {
      console.error("Error writing to localStorage:", error)
    }
  }
  return courses;
}
