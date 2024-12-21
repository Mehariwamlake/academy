import { db } from "@/lib/db";
import getCoursesByCategory from "../actions/getCourses";
import { auth } from "@clerk/nextjs/server";
import Hero from "@/components/Home/HeroSection";
import SlidesPerView from "@/components/Home/slide_events";
import dynamic from 'next/dynamic';
import Home_CoursesList from "@/components/Home/Home_CourseList";
const FaqList = dynamic(() => import('@/components/Home/faq'), { ssr: false });

export default async function Home() {
  // Fetch categories and courses concurrently
  const [courses] = await Promise.all([
    db.category.findMany({
      orderBy: { name: "asc" },
      include: {
        subCategories: {
          orderBy: { name: "asc" },
          include: { courses: true },  // Include courses inside subCategories
        },
      },
    }),
    getCoursesByCategory(null),
  ]);

  const { userId } = auth();

  return (
    <>
      <div className="flex flex-col bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
        <div className="pt-20">
          <Hero userId={userId} />
        </div>

        <SlidesPerView />
        <div className="flex flex-col items-center px-6 py-12 text-center space-y-6 md:space-y-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white mb-4">
            Learn Software Development <span className="text-yellow-500">from the ground up</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Our full-time, intensive program will first introduce you to the foundations of Computer Science, then specialize in what drives you.
            Our collaborative, project-based environment makes every student real-world ready after graduating.
          </p>
        </div>

        {/* Pass the courses data to LetestCourse */}
        <Home_CoursesList courses={courses} />

        <FaqList />
      </div>
    </>
  );
}
