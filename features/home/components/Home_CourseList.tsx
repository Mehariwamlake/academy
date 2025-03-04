"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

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
  const flattenedCourses = courses.flatMap(category =>
    category.subCategories.flatMap(subCategory => subCategory.courses)
  );

  return (
    <div className="flex flex-col items-center justify-center w-full gap-6 py-14 noselect">
      <h2 className="text-3xl font-bold text-center mb-6">
        Explore Our Courses
      </h2>

      {/* Slider */}
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
          1100: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
          
        }}
        className="w-full"
      >
        {flattenedCourses.map((course, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Home_CourseCard
                id={course.id}
                subtitle={course.subtitle || ""}
                image={course.imageUrl || ""}
                title={course.title}
                instructor={course.instructorId}
                price={course.price || 0}
                updatedAt={course.updatedAt}
              />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Home_CoursesList;
