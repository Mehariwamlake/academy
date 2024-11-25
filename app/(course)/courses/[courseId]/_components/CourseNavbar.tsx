import { Section, Course, Progress } from '@prisma/client';
import React from 'react'
import CourseMobileSidebar from './CourseMobileSidebar';

interface CourseNavbarProps {
  course: Course & {
    chapters: (Section & {
      userProgress: Progress[] | null;
    })[];
  };
  progressCount: number;
}

const CourseNavbar = ({course, progressCount}: CourseNavbarProps) => {
  return (
    <div className='pt-4 pl-6 px-4 h-full bg-background'>
      <CourseMobileSidebar
        course={course}
        progressCount={progressCount}
      />
    </div>
  )
}

export default CourseNavbar