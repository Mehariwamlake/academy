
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
import { Code, Grid, Layers, Search, Tag } from "lucide-react";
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
    <div className="h-screen w-full bg-transparent flex items-center justify-center px-8 lg:px-16 xl:px-24">
      <div className="relative w-full max-w-[1400px] mx-auto px-8 py-24 lg:py-24 mt-[900px] lg:mt-48">
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-24">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r
                             from-blue-500/10 to-purple-500/10 text-sm text-gray-400 mb-6"
          >
            <Code className="w-4 h-4" />
            Courses
          </div>
          <h1

            className="text-4xl md:text-5xl font-bold bg-gradient-to-r dark:from-gray-100 dark:to-gray-300 from-gray-400 to-gray-700 text-transparent bg-clip-text mb-6"
          >
            Welcome To Tech Vision
          </h1>
          <p
            className="text-lg text-gray-400 mb-8"
          >
            We are changing the game to help you level-up your coding journey.
          </p>
        </div>
        {/* Filters Section */}
        <div className="relative max-w-5xl mx-auto mb-12 space-y-6">
          {/* Search */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-300/20 to-purple-300/20 dark:from-blue-500/20 dark:to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-gray-500 dark:text-gray-400" />
              <input
                type="text"
                placeholder="Search Courses by title, language, or author..."
                className="w-full pl-12 pr-4 py-4 bg-gray-100 dark:bg-[#1e1e2e] hover:dark:bg-[#2e2e3e] hover:bg-gray-200 text-gray-800 dark:text-white
                                          rounded-xl border border-gray-300 dark:border-[#313244] hover:border-gray-400 dark:hover:border-[#414155]
                                          placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200"
              />
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-[#1e1e2e] rounded-lg ring-1 ring-gray-300 dark:ring-gray-800">
              <Tag className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Languages:</span>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Product found
              </span>

              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#1e1e2e] rounded-lg ring-1 ring-gray-300 dark:ring-gray-800">
                <button>
                  <Grid className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
                <button>
                  <Layers className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container my-6">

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

      </div>
    </div>
  );
}

async function CourseGrid() {
  const user = await getCurrentUser({ redirectIfNotFound: true });

  const courses = await getUserCourses(user!.id);

  if (courses.length === 0) {
    return (
      <div className="flex flex-col gap-2 items-start">
        You have no courses yet
        <Button asChild size="lg">
          <Link href="/">Browse Courses</Link>
        </Button>
      </div>
    );
  }

  return courses.map(course => (
    <Link href={`/courses/${course.id}`} key={course.id}>
      <Card
        className="overflow-hidden flex flex-col bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 
                   border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 
                   transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
      >
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">{course.name}</CardTitle>
        </CardHeader>

        <CardContent className="line-clamp-3 text-gray-600 dark:text-gray-400" title={course.description}>
          <h1>{course.description}</h1>
        </CardContent>

        <div className="flex-grow" />

        <CardFooter className="mt-3">
          <CardDescription className="text-gray-500 dark:text-gray-400">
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
        </CardFooter>

        <div
          className="bg-blue-500 dark:bg-blue-400 h-2 -mt-2 transition-all duration-300"
          style={{
            width: `${(course.lessonsComplete / course.lessonsCount) * 100}%`,
          }}
        />
      </Card>
    </Link>
  ));
}


function SkeletonCourseCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <SkeletonText className="w-full" />
        </CardTitle>
        <CardDescription>
          <SkeletonText className="w-3/4" />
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
