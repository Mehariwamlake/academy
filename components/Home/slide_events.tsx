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
    title: "web development",
    skill: "Intermediate",
    time: "12 weeks",
    projects: "Three",
    prereq: "Basic coding skills",
  },
  {
    title: "data structures and algorithms",
    skill: "Advanced",
    time: "16 weeks",
    projects: "Four",
    prereq: "Previous project experience",
  },
];



export default function SlidesPerView() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleButtonClick = (index: number) => {
    setSelectedIndex(index);
  };

  const selectedCourse = courses[selectedIndex];

  return (
    <div className="p-6 mt-12">
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <button
          onClick={() => handleButtonClick(0)}
          className={`py-2 px-4 rounded-lg font-semibold ${selectedIndex === 0 ? "bg-[#00d38d] text-white" : "bg-gray-200 text-black"}`}
        >
          Beginner
        </button>
        <button
          onClick={() => handleButtonClick(1)}
          className={`py-2 px-4 rounded-lg font-semibold ${selectedIndex === 1 ? "bg-[#00d38d] text-white" : "bg-gray-200 text-black"}`}
        >
          Intermediate
        </button>
        <button
          onClick={() => handleButtonClick(2)}
          className={`py-2 px-4 rounded-lg font-semibold ${selectedIndex === 2 ? "bg-[#00d38d] text-white" : "bg-gray-200 text-black"}`}
        >
          Advanced
        </button>
      </div>

      <div className="border-2 border-[#00d38d] rounded-xl p-6 shadow-lg bg-gradient-to-br from-white to-gray-100">
        <h2 className="text-2xl font-bold text-[#00d38d] mb-4 text-center">{selectedCourse.skill} Course</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#e0f7f1] p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Topics</h3>
            <p className="text-gray-900 text-base sm:text-lg">{selectedCourse.title}</p>
          </div>
          <div className="bg-[#e0f7f1] p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Time to Complete</h3>
            <p className="text-gray-900 text-base sm:text-lg">{selectedCourse.time}</p>
          </div>
          <div className="bg-[#e0f7f1] p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Projects</h3>
            <p className="text-gray-900 text-base sm:text-lg">{selectedCourse.projects}</p>
          </div>
          <div className="bg-[#e0f7f1] p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Pre-requirements</h3>
            <p className="text-gray-900 text-base sm:text-lg">{selectedCourse.prereq}</p>
          </div>
        </div>
      </div>
    </div>
  );
}