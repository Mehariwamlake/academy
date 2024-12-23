import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Section, Course, Progress } from '@prisma/client';
import React from 'react'
import CourseSidebar from './CourseSidebar';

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
      <SheetTrigger asChild>
        <Button variant={"outline"} size={"lg"} className="flex lg:hidden mr-2 bg-[#00d38d] mb-10">
          Section
        </Button>
      </SheetTrigger>
      <SheetContent side={"left"} className="p-0 border-l-none w-[20rem]">
        <CourseSidebar course={course} progressCount={progressCount} />
      </SheetContent>
    </Sheet>
  )
}

export default CourseMobileSidebar