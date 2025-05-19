import Preview from "@/components/Preview"
import { SkeletonButton } from "@/components/Skeleton"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { db } from "@/drizzle/db"
import { CourseSectionTable, LessonTable, ProductTable } from "@/drizzle/schema"
import { wherePublicCourseSections } from "@/features/courseSections/permissions/sections"
import { wherePublicLessons } from "@/features/lessons/permissions/lessons"
import { wherePublicProducts } from "@/features/products/permissions/products"
import { formatPlural, formatPrice } from "@/lib/formats"
import { sumArray } from "@/lib/sumArray"

import { and, asc, eq } from "drizzle-orm"
import { VideoIcon, Lock } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>
}) {
  const { productId } = await params
  const product = await getPublicProduct(productId)

  if (product == null) return notFound()

  const courseCount = product.courses.length
  const lessonCount = sumArray(product.courses, course =>
    sumArray(course.courseSections, s => s.lessons.length)
  )

  return (
    <div className="container my-6 ">
      <div className="flex gap-16 items-center justify-between lg:ml-10">
        <div className="flex gap-6 flex-col items-start">
          <div className="flex flex-col gap-2">
            <Suspense
              fallback={
                <div className="text-xl">
                  {formatPrice(product.price)}
                </div>
              }
            >
              <Price price={product.price} />
            </Suspense>
            <h1 className="text-4xl font-semibold">{product.name}</h1>
            <div className="text-muted-foreground">
              {formatPlural(courseCount, {
                singular: "course",
                plural: "courses",
              })}{" "}
              •{" "}
              {formatPlural(lessonCount, {
                singular: "lesson",
                plural: "lessons",
              })}
            </div>
          </div>

          <div className="text-xl w-auto">
            <Preview value={product.description} />
          </div>
          <Suspense fallback={<SkeletonButton className="h-12 w-36" />}>

            <Link
              href={`/products/${product.id}/purchase`}
              className="text-white text-2xl w-full"
            >
              <Button className="bg-green-500 w-full hover:bg-green-300">
                Buy Now
              </Button>

            </Link>


          </Suspense>
        </div>

      </div>
      <div className="flex flex-col md:flex-row md:flex-wrap gap-8 mt-10 relative">
        {product.courses.map((course, index) => {
          const isFirstCourse = index === 0
          const isLast = index === product.courses.length - 1

          const firstSectionId = isFirstCourse ? course.courseSections[0]?.id : undefined

          return (
            <div key={course.id} className="relative w-full md:w-[320px]">
              {!isLast && (
                <div className="hidden md:block absolute right-[-32px] top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  →
                </div>
              )}

              <Card className="shadow-sm border-muted bg-background transition-all hover:shadow-md hover:border-primary">
                <CardHeader className="pb-2 relative">
                  <Badge variant="outline" className="absolute top-2 right-2 text-xs">
                    Step {index + 1}
                  </Badge>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {course.name}
                  </CardTitle>
                  <CardDescription className="text-sm mt-1 text-muted-foreground">
                    {formatPlural(course.courseSections.length, {
                      plural: "sections",
                      singular: "section",
                    })}{" "}
                    •{" "}
                    {formatPlural(
                      sumArray(course.courseSections, s => s.lessons.length),
                      {
                        plural: "lessons",
                        singular: "lesson",
                      }
                    )}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <Accordion type="multiple" defaultValue={firstSectionId ? [firstSectionId] : []} className="space-y-2">
                    {course.courseSections.map(section => (
                      <AccordionItem key={section.id} value={section.id} className="rounded-lg border bg-muted/30">
                        <AccordionTrigger className="flex justify-between px-4 py-2 text-left hover:bg-muted rounded-t-lg transition">
                          <div className="flex flex-col">
                            <span className="text-base font-medium text-foreground">{section.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatPlural(section.lessons.length, {
                                plural: "lessons",
                                singular: "lesson",
                              })}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 py-2 space-y-2">
                          {section.lessons.map(lesson => (
                            <div key={lesson.id} className="flex items-center gap-3 text-sm">
                              <VideoIcon className="size-4 text-muted-foreground" />
                              {lesson.status === "preview" ? (
                                <Link
                                  href={`/courses/${course.id}/lessons/${lesson.id}`}
                                  className="text-foreground hover:underline"
                                >
                                  {lesson.name}{" "}
                                  <Badge variant="first" className="ml-2">Sample</Badge>
                                </Link>
                              ) : (
                                <span className="text-muted-foreground">
                                  {lesson.name}
                                  <Badge variant="secondary" className="p-1">
                                    <Lock className="size-3" />
                                  </Badge>
                                </span>
                              )}
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          )
        })}

      </div>


    </div>
  )
}



async function Price({ price }: { price: number }) {

  if (price === 0) {
    return <div className="text-xl">{formatPrice(price)}</div>
  }

  return (
    <div className="flex gap-2 items-baseline">
      <div className="line-through text-sm opacity-50">
        {formatPrice(price * 2)}
      </div>
      <div className="text-xl">
        {formatPrice(price)}
      </div>
    </div>
  )
}

async function getPublicProduct(id: string) {


  const product = await db.query.ProductTable.findFirst({
    columns: {
      id: true,
      name: true,
      description: true,
      price: true,
      imageUrl: true,
    },
    where: and(eq(ProductTable.id, id), wherePublicProducts),
    with: {
      courseProducts: {
        columns: {},
        with: {
          course: {
            columns: { id: true, name: true },
            with: {
              courseSections: {
                columns: { id: true, name: true },
                where: wherePublicCourseSections,
                orderBy: asc(CourseSectionTable.order),
                with: {
                  lessons: {
                    columns: { id: true, name: true, status: true },
                    where: wherePublicLessons,
                    orderBy: asc(LessonTable.order),
                  },
                },
              },
            },
          },
        },
      },
    },
  })

  if (product == null) return product



  const { courseProducts, ...other } = product

  return {
    ...other,
    courses: courseProducts.map(cp => cp.course),
  }
}
