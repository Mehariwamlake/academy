"use client";
// import Swiper core and required modules
import { Navigation} from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

import {useState, useEffect } from 'react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

type Course = {
    id: string;
    title: string;
    description: string | null;
    instructorId: string;
    subtitle: string | null;
    imageUrl: string | null;
    price: number | null;
    isPublished: boolean;
    categoryId: string;
    subCategoryId: string;
    levelId: string | null;
    createdAt: Date;
    updatedAt: Date;
}
const Cardswiper: React.FC = ()=> {
    const [courses, setCourses] = useState<Course[]>([]);
    useEffect(() => {
        fetch('/api/courses')
            .then(res => res.json())
            .then(data => setCourses(data));
    }, []);
    
  return (
    <div className="flex items-center justify-center h-full container gap-6 noselect">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          940: {
            slidesPerView: 2,
            spaceBetween: 20,
            slidesPerGroup: 2,
          },
          1400: {
            slidesPerView: 3,
            spaceBetween: 39,
            slidesPerGroup: 1,
          },
        }}
        className="flex items-center justify-center"
        modules={[Navigation]}
        navigation
      >
        {courses.map((course) => (
            <SwiperSlide key={course.title}>
                console.log(course.title)
                <h1>{course.title}</h1>
            </SwiperSlide>
        ))}
      <SwiperSlide>Slide 1</SwiperSlide>
      <SwiperSlide>Slide 2</SwiperSlide>
      <SwiperSlide>Slide 3</SwiperSlide>
      <SwiperSlide>Slide 4</SwiperSlide>
      ...
    </Swiper>
    </div>
  );

};
export default Cardswiper;



