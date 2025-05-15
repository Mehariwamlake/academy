"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CheckCircle2Icon, VideoIcon } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export function CoursePageClient({
  course,
}: {
  course: {
    id: string
    courseSections: {
      id: string
      name: string
      lessons: {
        id: string
        name: string
        isComplete: boolean
      }[]
    }[]
  }
}) {
  const { lessonId } = useParams()
  const defaultSection =
    typeof lessonId === "string"
      ? course.courseSections.find(section =>
          section.lessons.some(lesson => lesson.id === lessonId)
        )
      : course.courseSections[0]

  return (
    <Accordion
      type="multiple"
      defaultValue={defaultSection ? [defaultSection.id] : undefined}
      className="w-full space-y-2"
    >
      {course.courseSections.map(section => (
        <AccordionItem
          key={section.id}
          value={section.id}
          className="rounded-lg border bg-muted/40 shadow-sm overflow-hidden"
        >
          <AccordionTrigger className="px-4 py-3 text-md font-semibold hover:bg-muted transition rounded-t-lg">
            {section.name}
          </AccordionTrigger>
          <AccordionContent className="px-4 py-3 flex flex-col gap-2 bg-background rounded-b-lg">
            {section.lessons.map(lesson => {
              const isActive = lesson.id === lessonId
              return (
                <Link
                  key={lesson.id}
                  href={`/courses/${course.id}/lessons/${lesson.id}`}
                >
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full flex items-center gap-3 text-sm px-3 py-2 transition hover:bg-muted rounded-md",
                      isActive &&
                        "bg-accent text-accent-foreground font-medium shadow-sm"
                    )}
                  >
                    <VideoIcon className="size-4 text-muted-foreground" />
                    <span className="truncate">{lesson.name}</span>
                    <div className="ml-auto">
                      {lesson.isComplete && (
                        <CheckCircle2Icon className="size-4 text-green-500" />
                      )}
                      {!lesson.isComplete && isActive && (
                        <Badge variant="secondary" className="text-xs">
                          In Progress
                        </Badge>
                      )}
                    </div>
                  </Button>
                </Link>
              )
            })}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
