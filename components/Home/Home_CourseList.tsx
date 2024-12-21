"use client";

import { motion } from "framer-motion";

import Home_CourseCard from "./Home_CourseCard";

interface Course {
  
  id: string;
  instructorId: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  imageUrl: string | null;
  price: number | null;
  updatedAt: Date;
}

interface HomeCoursesListProps {
  courses: {
    subCategories: {
      courses: Course[];
    }[];
  }[];
}

const Home_CoursesList = ({ courses }: HomeCoursesListProps) => {
  // Flatten the courses array from subCategories
  const flattenedCourses = courses.flatMap(category => category.subCategories.flatMap(subCategory => subCategory.courses));



  return (
    <div className="flex flex-col items-center justify-center w-full gap-6 py-14 noselect">
     

      {/* Card Carousel */}
      <div className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {flattenedCourses.map((course, index) => (
            <motion.div
              key={index}
              className="flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Home_CourseCard
                id= {course.id}
                subtitle={course.subtitle || ""}
                image={course.imageUrl || ""}
                title={course.title}
                instructor={course.instructorId}
                price={course.price || 0}
                updatedAt={course.updatedAt}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home_CoursesList;
