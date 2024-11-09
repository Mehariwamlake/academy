import { db } from "@/lib/db";
import getCoursesByCategory from "../actions/getCourses";
import dynamic from 'next/dynamic';
import Image from 'next/image';
const Categories = dynamic(() => import('@/components/custom/Categories'), { ssr: false });
const CourseCard = dynamic(() => import('@/components/courses/CourseCard'), { ssr: false });
const CategoryButton = dynamic(() => import('@/components/custom/CategoryButton'), { ssr: false });


export default async function Home() {
  // Fetch categories and courses concurrently
  const [categories, courses] = await Promise.all([
    db.category.findMany({
      orderBy: { name: "asc" },
      include: {
        subCategories: { orderBy: { name: "asc" } },
      },
    }),
    getCoursesByCategory(null),
  ]);

  return (
    <>
      <section className="hero flex flex-col md:flex-row items-center justify-between px-6 py-12 md:px-16 space-y-6 md:space-y-6">
        <div className="text-content text-center md:text-left md:max-w-lg">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            Become a Software Engineer.
          </h2>
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 mb-6">
            Discover courses that will lead you toward expertise in programming, development, and software engineering.
          </p>
          <a
            href="#courses"
            className="cta-btn bg-yellow-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-yellow-800 transition"
          >
            Start Learning Today
          </a>
        </div>
        <div className="image-content flex justify-center">
          <Image
            src="/coding.png"
            height={300}
            width={300}
            alt="logo"
            
            priority
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </div>
      </section>


      <div className="flex flex-col items-center px-6 py-12 text-center space-y-6 md:space-y-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white mb-4">
          Learn Software Development <span className="text-yellow-500">from the ground up</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
          Our full-time, intensive program will first introduce you to the foundations of Computer Science, then specialize in what drives you.
          Our collaborative, project-based environment makes every student real-world ready after graduating.
        </p>
      </div>

      <div id="courses" className="md:mt-5 md:px-10 xl:px-16 pb-16">
        <Categories categories={categories} selectedCategory={null} />
        <div className="flex flex-wrap gap-7 justify-center">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:px-16 bg-gray-100 dark:bg-gray-800">
        <div className="text-center md:text-left md:max-w-md">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 dark:text-white mb-4">
            The school where you learn <span className="font-bold">why</span>, not just <span className="font-bold">how</span>.
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Tech Vision is a Coding bootcamp founded in Silicon Valley to address the gap in the education system for aspiring software engineers.
          </p>
          <p className="text-gray-600 mt-4 dark:text-gray-300">
            After Tech Vision opened its doors in 2024, the world’s most innovative companies have noticed. Graduates have found jobs at LinkedIn, Google, Tesla, Docker, Apple, Dropbox, Facebook, Pinterest, Genentech, Cisco, IBM, and more.
          </p>
        </div>

        <div className="mt-8 md:mt-0 flex flex-col space-y-4 w-full md:w-1/2">
          <CategoryButton
            text="For learners"
            icon="🎓"
            description="Only motivation and talent is needed to learn Computer Science from the ground up!
            Our students collaborate on projects and learn from each other. Regardless of your previous education, age, or gender, you'll learn skills that employers value and reward in Software Development Careers."
          />
          <CategoryButton
            text="For career switchers"
            icon="🔄"
            description="No matter in which sector you were working in; Computer Science might be the right path for you!
            With our non-traditional methodology, you'll learn the skills of the future that will help you get a well-paid job in the fastest growing industry."
          />
          <CategoryButton
            text="For parents"
            icon="❤️"
            description="Software Engineer is a promising job, but it's normal to wonder if it is the right path for your kid. Well, encourage them to complete our Application Process!
            It is the perfect example of what and how students will learn at Tech Vision School. Probably the best way to determine whether they like programming or not and if our methodology suits them best."
          />
          <CategoryButton
            text="For businesses"
            icon="🏢"
            description="Tech Vision School offers a scalable, first-rate education model built by Silicon Valley experts with a sustainable financial model.
            Our students have landed jobs across all industries and company sizes. Well trained, they have the skills you're looking for to start working with your teams immediately."
          />
          <CategoryButton
            text="For the economy"
            icon="💼"
            description="Our campuses, located in the world's most innovative cities, harness exciting energy and foster inclusivity and creativity.
            Train world-class software engineers while developing tech talent, fuel local companies, growth and economic development, and attract more companies to your city, state or country!"
          />
        </div>
      </div>
    </>
  );
}
