
import { auth, clerkClient } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { getDashboardCourses } from "../../../../actions/getDashboardCourses"
import { InfoCard } from "../../_components/InfoCard"
import UserCard from "../../_components/UserCard"
import { CheckCircle, Clock, Star } from "lucide-react"
import CoursesList from "@/components/courses/CoursesList"

const LearningPage = async () => {
  const { userId } = auth()

  if (!userId) {
    return redirect('/sign-in')
  }
  const user = await clerkClient.users.getUser(userId);
  const { completedCourses, coursesInProgress } = await getDashboardCourses(
    userId
  );
  const xp = typeof user.publicMetadata.xp === 'number' ? user.publicMetadata.xp : 0;
  

  return (
    <div className="p-6 space-y-4 container">
      <div className="flex flex-col mb-6 md:gap-1 items-center sm:items-start">
        <h1 className="text-lg font-semibold sm:text-xl md:text-2xl sm:font-bold">
          Welcome back {user.firstName?.charAt(0)?.toUpperCase()}
          {user.firstName?.slice(1)}!
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Take a look your learning progress for Today{" "}
          {new Date(Date.now()).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>
      <div className="bg-secondary border rounded-3xl overflow-hidden">
        <UserCard />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
          <InfoCard
            icon={Clock}
            label="In Progress"
            numberOfItems={coursesInProgress.length}
            nameOfItems={"Courses"}
          />
          <InfoCard
            icon={CheckCircle}
            label="Completed"
            numberOfItems={completedCourses.length}
            nameOfItems={"Courses"}
          />
          <InfoCard
            icon={Star}
            label="Points"
            numberOfItems={xp}
            nameOfItems={"XP"}
          />
        </div>
      </div>
      <div className="bg-secondary border rounded-3xl overflow-hidden p-5">
        <CoursesList items={[...coursesInProgress, ...completedCourses]} />
      </div>
    </div>
  );
};
export default LearningPage