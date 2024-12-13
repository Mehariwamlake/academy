import { db } from "@/lib/db";
import { clerkClient } from "@clerk/nextjs/server";
import { Course } from "@prisma/client";
import { Gem } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CourseCard: React.FC<{ course: Course }> = async ({ course }: { course: Course }) => {
  const user = await clerkClient().users.getUser(course.instructorId);
  console.log(user);
  const instructor = await clerkClient().users.getUser(course.instructorId);
  console.log(course.instructorId);
  let level;

  if (course.levelId) {
    level = await db.level.findUnique({
      where: {
        id: course.levelId,
      },
    });
  }

  return (
    <Link
      href={`/courses/${course.id}/overview`}
      className="border rounded-lg cursor-pointer flex flex-col w-full sm:w-80 md:w-[320px] lg:w-[360px] shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Image
        src={course.imageUrl ? course.imageUrl : "/image_placeholder.webp"}
        alt={course.title}
        width={500}
        height={300}
        loading="lazy"
        className="rounded-t-xl w-full h-[180px] object-cover"
      />
      <div className="px-4 py-4 flex flex-col gap-2">
        <h4 className="text-balance text-lg font-bold hover:text-[#FDAB04]">{course.title}</h4>
        <div className="flex justify-between text-sm font-medium">
          {instructor && (
            <div className="flex gap-2 items-center">
              <Image
                src={instructor.imageUrl ? instructor.imageUrl : "/avatar_placeholder.jpg"}
                alt={instructor.fullName ? instructor.fullName : "Instructor photo"}
                width={30}
                height={30}
                className="rounded-full"
                loading="lazy"
              />
              <p className="truncate">{instructor.fullName}</p>
            </div>
          )}
          {level && (
            <div className="flex gap-2">
              <Gem size={20} />
              <p>{level.name}</p>
            </div>
          )}
        </div>

        <p className="text-sm font-bold text-gray-900 dark:text-white mt-2">$ {course.price}</p>
      </div>
    </Link>
  );
};

export default CourseCard;
