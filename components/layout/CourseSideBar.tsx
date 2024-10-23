import { db } from "@/lib/db";
import { Course, Section } from "@prisma/client";
import Link from "next/link";
import { Progress } from "../ui/progress";

interface CourseSideBarProps {
  course: Course & { sections: Section[] };
  studentId: string;
}

const CourseSideBar = async ({ course, studentId }: CourseSideBarProps) => {
  const publishedSections = await db.section.findMany({
    where: {
      courseId: course.id,
      isPublished: true,
    },
    orderBy: {
      position: "asc",
    },
  });

  const publishedSectionIds = publishedSections.map((section) => section.id);

  const purchase = await db.purchase.findUnique({
    where: {
      customerId_courseId: {
        customerId: studentId,
        courseId: course.id,
      },
    },
  });

  const completedSections = await db.progress.count({
    where:{
      studentId,
      sectionId: {
        in: publishedSectionIds,
      },
      isCompleted: true,
    }
  });

  const progressPercentage = (completedSections / publishedSectionIds.length) * 100;

  return (
    <div className="hidden md:flex flex-col w-64 border-r shadow-md px-3 my-4 text-sm font-medium">
      <h1 className="text-lg font-bold text-center mb-4 text-gray-900 dark:text-white">
        {course.title}
      </h1>
      {purchase && (
        <div>
          <Progress value={progressPercentage} className="h-2 bg-gray-200 dark:bg-[#2f3b47]" />
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {Math.round(progressPercentage)}% completed
          </p>
        </div>
      )}
      <Link
        href={`/courses/${course.id}/overview`}
        className="p-3 rounded-lg hover:bg-[#FFF8EB] dark:hover:bg-[#2f3b47] mt-4 text-gray-900 dark:text-gray-300"
      >
        Overview
      </Link>
      {publishedSections.map((section) => (
        <Link
          key={section.id}
          href={`/courses/${course.id}/sections/${section.id}`}
          className="p-3 rounded-lg hover:bg-[#FFF8EB] dark:hover:bg-[#2f3b47] mt-4 text-gray-900 dark:text-gray-300"
        >
          {section.title}
        </Link>
      ))}
    </div>
  );
};

export default CourseSideBar;
