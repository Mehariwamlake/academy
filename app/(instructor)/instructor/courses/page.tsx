import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { DataTable } from "@/components/custom/DataTable";
import { columns } from "@/components/courses/Columns";

const CoursesPage = async () => {
  const { userId } = auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const courses = await db.course.findMany({
    where: {
      instructorId: userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="px-4 sm:px-6 py-4"> {/* Adjusted padding for mobile */}
      <Link href="/instructor/create-course">
        <Button className="mb-4"> {/* Margin bottom for spacing */}
          Create New Course
        </Button>
      </Link>
      <div className="mt-5 overflow-x-auto"> {/* Allow horizontal scroll on small screens */}
        <DataTable columns={columns} data={courses} />
      </div>
    </div>
  );
};

export default CoursesPage;
