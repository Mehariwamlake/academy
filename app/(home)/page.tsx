import { db } from "@/lib/db";
import getCoursesByCategory from "../actions/getCourses";
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";

const CourseCard = dynamic(() => import('@/components/courses/CourseCard'), { ssr: false });
const CategoryButton = dynamic(() => import('@/components/custom/CategoryButton'), { ssr: false });


export default async function Home() {
  // Fetch categories and courses concurrently
  const [courses] = await Promise.all([
    db.category.findMany({
      orderBy: { name: "asc" },
      include: {
        subCategories: { 
          orderBy: { name: "asc" },
          include: { courses: true }
        },
      },
    }),
    getCoursesByCategory(null),
  ]);
  const courses1 = [
    {
      title: "Cook Course",
      image:
        "https://images.unsplash.com/photo-1556911261-6bd341186b2f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNvb2t8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "How to be organized",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBzeWNvbG9neXxlbnwwfDB8MHx8fDA%3D",
    },
    {
      title: "Street Art",
      image:
        "https://images.unsplash.com/photo-1583225214464-9296029427aa?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN0cmVldCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Photography",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Video Editing",
      image:
        "https://images.unsplash.com/photo-1526698905402-e13b880ad864?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHZpZGVvJTIwZWRpdHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Business Course",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnVzc2luZXNzfGVufDB8fDB8fHww",
    },
    // {
    //   title: "Mechatrnoics",
    //   image:
    //     "https://plus.unsplash.com/premium_photo-1663054378169-8ffea2e11c42?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QUl8ZW58MHx8MHx8fDA%3D",
    // },
    // {
    //   title: "How to use ChatGPT",
    //   image:
    //     "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fiphonesoft.fr%2Fimages%2F2023%2F01%2Fchatgpt-logo-header-banner.jpg&f=1&nofb=1&ipt=71b6734ff72bc11d4f4ae6fe7fb7913640038075c6f473cd227cc93f5e425d7d&ipo=images",
    // },
  ];
  const courses2 = [
    {
      title: "Artificial Intelligence",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTF8fEFJfGVufDB8fDB8fHww",
    },
    // {
    //   title: "IT & Software ",
    //   image:
    //     "https://plus.unsplash.com/premium_photo-1663012876180-86a7fc80ca86?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fElUJTIwJTI2JTIwU29mdHdhcmV8ZW58MHx8MHx8fDA%3D",
    // },
    {
      title: "Marketing",
      image:
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFya2V0aW5nfGVufDB8fDB8fHww",
    },
    {
      title: "Digital Marketing",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRpZ2l0YWwlMjBtYXJrZXRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Healthy Lifestyle",
      image:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGxpZmVzdHlsZXxlbnwwfDB8MHx8fDA%3D",
    },
    {
      title: "Camping",
      image:
        "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Health & Fitness",
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEZpdG5lc3N8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Teaching & Academics",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGVhY2hpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];
  interface courseProps {
    image: string;
    title: string;
  }
  const CourseImage = ({ course }: { course: courseProps }) => {
    return (
      <div className="w-full !w-[410px] h-[260px] rounded-xl border-2 !mx-4 group relative overflow-hidden">
        <span className="opacity-0 duration-300 group-hover:opacity-100 absolute z-50 bottom-0 left-0 text-foreground bg-background px-4 py-2 text-lg rounded-tr-xl">
          {course.title}
        </span>
        <Image
          width={1000}
          height={500}
          src={course.image}
          alt="image"
          className="h-full w-full object-cover"
        />
      </div>
    );
  };

  const { userId } = auth();

  return (
    <>

      <div className="flex flex-col gap-6">
        <section className="flex flex-col items-center justify-center h-full container gap-6 pt-10 md:pt-24 lg:pt-36">
          <h1 className="font-bold text-2xl max-w-none sm:text-3xl sm:max-w-3xl md:text-4xl md:max-w-4xl lg:text-6xl lg:max-w-6xl text-center">
            Become a Software Engineer
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-3xl text-center font-light">
            Discover courses that will lead you toward expertise in programming, development, and software engineering.
          </p>
          <div className="flex items-center justify-center gap-3">
            {userId ? (
              <Link className={cn(buttonVariants({ size: "lg" }), "duration-300 transition-all")} href="/learning/dashboard">
                Get started
              </Link>
            ) : (
              <>
                <Link className={cn(buttonVariants({ size: "lg" }), "duration-300 transition-all")} href="/sign-up">
                  Sign up
                </Link>
              </>
            )}
            <Link className={cn(buttonVariants({ variant: "outline", size: "lg" }), "duration-300 transition-all")} href="https://t.me/+QoSDOH2wTlZlNGZk">
              Join our community
            </Link>
          </div>
        </section>

        <section className="flex flex-col items-center justify-center h-full gap-6 py-14 w-screen">
          <Marquee pauseOnClick={true} className="!rotate-[-4deg]" speed={30}>
            {courses1.map((item, index) => (
              <CourseImage course={item} key={index} />
            ))}
          </Marquee>
          <Marquee
            pauseOnClick={true}
            className="!rotate-[-4deg]"
            gradientWidth={250}
            speed={30}
            direction="right"
          >
            {courses2.map((item, index) => (
              <CourseImage course={item} key={index} />
            ))}
          </Marquee>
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


        <section className="flex flex-col items-center justify-center h-full container gap-6 py-14">
          <h1 className="font-bold text-xl max-w-none sm:text-2xl sm:max-w-2xl md:text-3xl md:max-w-3xl lg:text-5xl lg:max-w-5xl text-center">
            Latest Courses
            <p className="text-muted-foreground text-sm md:text-base max-w-3xl text-center font-light mt-3">
              Find the best course for yourself.
            </p>
          </h1>

          <section className="flex flex-col items-center justify-center h-full gap-6 py-14 w-screen">
            <div className="flex flex-wrap gap-7 justify-center">
              {courses.map((category, index) => (
                <div key={index} className="flex flex-col gap-4">
                 
                  <div className="flex flex-wrap gap-4">
                    {category.subCategories.map((subCategory, index) => (
                      <div key={index} className="flex flex-col gap-4">
                        
                        <div className="flex flex-wrap gap-4">
                          {subCategory.courses.map((course, index) => (
                            <CourseCard course={course} key={index} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>


          </section>
        </section>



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
      </div>
    </>
  );
}
