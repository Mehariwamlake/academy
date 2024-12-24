import { db } from "@/lib/db";
import getCoursesByCategory from "../actions/getCourses";
import Hero from "@/components/Home/HeroSection";
import SlidesPerView from "@/components/Home/slide_events";
import dynamic from 'next/dynamic';
import Home_CoursesList from "@/components/Home/Home_CourseList";
import Skill_gain from "@/components/Home/skill_gain";
import LearingPlatform from "@/components/Home/learing-platform";
import JoinOver from "@/components/Home/Join-over";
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



  return (
    <>
      <div className="flex flex-col bg-[#F2F0EF] dark:bg-gray-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
        <div className="pt-20">
          <Hero/>
        </div>

        <SlidesPerView />
        <Skill_gain />

        {/* Pass the courses data to LetestCourse */}
        <Home_CoursesList courses={courses} />
        <LearingPlatform />

        <FaqList />
        <JoinOver />
      </div>
    </>
  );
}
