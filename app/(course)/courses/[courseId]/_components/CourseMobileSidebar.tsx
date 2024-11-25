import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Section, Course, Progress } from '@prisma/client';
import React from 'react'
import CourseSidebar from './CourseSidebar';
import Link from 'next/link';

interface CourseMobileSidebarProps {
  course: Course & {
    chapters: (Section & {
      userProgress: Progress[] | null;
    })[];
  };
  progressCount: number;
}

const CourseMobileSidebar = ({course, progressCount}: CourseMobileSidebarProps) => {
  return (
    <Sheet>
      <SheetTrigger>
        <Button variant={"outline"} size={"icon"} className="flex lg:hidden mr-2 bg-secondary">
          Section
        </Button>
      </SheetTrigger>
      <SheetContent side={"left"} className="p-0 border-l-none w-[20rem]">
      <Link
            href={`/courses/${course.id}/overview`}
            className={`p-3 rounded-lg hover:bg-[#FFF8EB] dark:hover:bg-[#2f3b47] mt-4`}
          >
            Overview
          </Link>
        <CourseSidebar course={course} progressCount={progressCount} />
      </SheetContent>
    </Sheet>
  )
}

export default CourseMobileSidebar