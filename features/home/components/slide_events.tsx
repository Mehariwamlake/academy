'use client';
import { useState } from "react";

const courses = [
  {
    title: "HTML and CSS",
    skill: "Beginner",
    time: "8 weeks",
    projects: "Two",
    prereq: "Laptop + internet",
  },
  {
    title: "Web Development",
    skill: "Intermediate",
    time: "12 weeks",
    projects: "Three",
    prereq: "Basic Coding Skills",
  },
  {
    title: "DSA",
    skill: "Advanced",
    time: "16 weeks",
    projects: "Four",
    prereq: "Basic Coding Skills",
  },
];

export default function SlidesPerView() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleButtonClick = (index: number) => {
    setSelectedIndex(index);
  };

  const selectedCourse = courses[selectedIndex];

  return (
    <div className="p-6 mt-12 text-gray-900 dark:text-gray-100">
      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {["Beginner", "Intermediate", "Advanced"].map((level, index) => (
          <button
            key={index}
            onClick={() => handleButtonClick(index)}
            className={`py-2 px-4 rounded-lg font-semibold transition-all ${selectedIndex === index
                ? "bg-[#00d38d] text-white shadow-lg dark:shadow-[#00d38d]/50"
                : "bg-gray-200 dark:bg-gray-700 text-black dark:text-gray-300"
              }`}
          >
            {level}
          </button>
        ))}
      </div>
      
      {/* Course Details */}
      {selectedCourse && (
        <div className="border-2 border-[#00d38d] rounded-xl md:rounded-full p-6 shadow-lg bg-[#F2F0EF] dark:bg-gray-800">

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 ">
            {[
              { title: "Topics", content: selectedCourse.title },
              { title: "Time to Complete", content: selectedCourse.time },
              { title: "Projects", content: selectedCourse.projects },
              { title: "Pre-requirements", content: selectedCourse.prereq },
            ].map((item, idx) => (

            <div
              key={idx}
              className=" p-4 rounded-lg shadow-sm md:divide-x-4 border-[#00d38d] divide-[#00d38d]"
            >
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white text-center">
                {item.title}
              </h3>
              <p className="text-gray-900 dark:text-white text-base sm:text-lg text-center">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      
      </div>
      )}
    </div>
  );
}
