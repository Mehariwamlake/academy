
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
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"
import { cacheGet, cacheSet, getUserCourseAccessKey } from "@/features/courses/db/cache"
import { wherePublicCourseSections } from "@/features/courseSections/permissions/sections"
import { wherePublicLessons } from "@/features/lessons/permissions/lessons"
import { formatPlural } from "@/lib/formats"

import { and, countDistinct, eq } from "drizzle-orm"

import Link from "next/link"
import { Suspense } from "react"

// Types for Course
type Course = {
  id: string
  name: string
  description: string 
  sectionsCount: number
  lessonsCount: number
  lessonsComplete: number
}

export default function CoursesPage() {
  return (
    <div className="container my-6">
      <Card>
        <CardHeader className="text-4xl">
          My Courses
        </CardHeader>
        <CardDescription className="text-2xl">
        Improve your web development skills in a variety of languages and frameworks, including HTML, CSS, JavaScript, React, TypeScript, and cutting-edge methods in AI.

        </CardDescription>
      </Card>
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
  const user = await getCurrentUser({ redirectIfNotFound: true })

  
 

  const courses = await getUserCourses(user!.id)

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

  return courses.map(course => (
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

// Caching logic for fetching user courses
async function getUserCourses(userId: string): Promise<Course[]> {
  const cacheKey = getUserCourseAccessKey(userId)

  // Check Redis cache first
  const cachedCourses = await cacheGet<Course[]>(cacheKey);
  console.log("Cached Courses:", cachedCourses); // Log to check what's being returned from Redis

  // Handle case when no cached data is found
  if (cachedCourses && Array.isArray(cachedCourses)) {
    console.log("Cache hit for user courses:", userId);
    return cachedCourses;
  }

  console.log("Cache miss. Fetching from database:", userId);

  // Fetch courses from database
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
      and(
        eq(UserCourseAccessTable.courseId, CourseTable.id),
        eq(UserCourseAccessTable.userId, userId)
      )
    )
    .leftJoin(
      CourseSectionTable,
      and(
        eq(CourseSectionTable.courseId, CourseTable.id),
        wherePublicCourseSections
      )
    )
    .leftJoin(
      LessonTable,
      and(eq(LessonTable.sectionId, CourseSectionTable.id), wherePublicLessons)
    )
    .leftJoin(
      UserLessonCompleteTable,
      and(
        eq(UserLessonCompleteTable.lessonId, LessonTable.id),
        eq(UserLessonCompleteTable.userId, userId)
      )
    )
    .orderBy(CourseTable.name)
    .groupBy(CourseTable.id);

  console.log("Courses fetched from database:", courses); // Log the fetched courses

  // Cache the result for 1 hour (3600 seconds)
  await cacheSet(cacheKey, courses, 3600);
  console.log("Courses cached for user:", userId); // Log when the data is cached
  
  return courses;
}
