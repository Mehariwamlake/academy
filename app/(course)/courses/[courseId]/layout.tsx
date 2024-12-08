import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import CourseSidebar from "./_components/CourseSidebar";
import getProgress from "@/app/actions/get-progress";
import CourseNavbar from "./_components/CourseNavbar";
import Navbar from "@/app/(learning)/learning/_components/Navbar";


const CourseDetailsLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { courseId: string };
}) => {
  const { userId } = auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const course = await db.course.findUnique({
    where: {
      id: params.courseId,
    },
    include: {
      sections: {
        where: {
          isPublished: true,
        },
        include: {
          progress: {
            where: {
              studentId: userId,
            },
          },
        },
        orderBy: {
          position: "asc",
        },
      },
    },
  });

  if (!course) {
    return redirect("/");
  }
  const progressCount = await getProgress(userId, course.id);

  const courseWithChapters = {
    ...course,
    chapters: course.sections.map(section => ({
      ...section,
      userProgress: section.progress,
    })),
  };

  return (
    
    <div className="h-full flex flex-col">
      <div className="h-[80px] md:pl-[250px] w-full z-50">
        <Navbar />
      </div>
      <div className="h-[80px] lg:pl-[350px] inset-y-0 w-full z-50">
        <CourseNavbar course={courseWithChapters} progressCount={progressCount} />
      </div>

      <div className="hidden lg:flex h-full w-[350px] inset-y-0 z-50 fixed top-0 left-0">
        <CourseSidebar course={courseWithChapters} progressCount={progressCount} />
      </div>
      <div className="lg:pl-[350px] h-full">{children}</div>
    </div>
    
  );
};

export default CourseDetailsLayout;
