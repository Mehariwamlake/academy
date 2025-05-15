'use client'

import React from 'react'
import {
  FaMapMarkerAlt,
  FaRegClock,
  FaLaptop,
  FaHeart,
} from 'react-icons/fa'
import CategoryCard from '../../../components/custom/CategoryCard'

function LearningPlatform() {
  return (
    <>
      <div className="md:mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
          Hands-on Learning Platform
        </h1>
      </div>

      <div className="container mx-auto p-4 md:mb-24 relative">
        <div className="flex flex-col md:flex-row justify-between relative z-10">
          {/* Left Section */}
          <div className="w-full md:w-1/2 space-y-8 md:mt-20 md:pr-8">
            <CategoryCard
              title="AI-powered Learning Platform"
              icon={<FaMapMarkerAlt className="text-4xl md:text-6xl text-[#00d38d]" />}
              description="A smart platform offering tailored learning paths, real-time feedback, and AI-driven insights. Accelerate skill mastery with adaptive tools and resources."
            />
            <CategoryCard
              title="Learn by Instructor"
              icon={<FaRegClock className="text-4xl md:text-6xl text-[#00d38d]" />}
              description="Interactive, expert-led sessions to master web development concepts and best practices. Gain personalized guidance and insights from industry professionals."
            />
            <CategoryCard
              title="Real-world Projects"
              icon={<FaHeart className="text-4xl md:text-6xl text-[#00d38d]" />}
              description="Hands-on experience building functional websites and applications, applying modern tools and technologies. Develops practical skills and a portfolio to showcase expertise."
            />
            <CategoryCard
              title="Assessment & Certification"
              icon={<FaLaptop className="text-4xl md:text-6xl text-[#00d38d]" />}
              description="A structured process to evaluate skills, knowledge, or performance, followed by awarding credentials to recognize proficiency. It ensures validation of competencies for personal and professional growth."
            />
          </div>

          {/* Right Section (optional visual content can go here) */}
          <div className="w-full md:w-3/4 flex justify-center md:justify-end">
            <div className="w-full md:w-[90%] lg:w-[100%]">
              {/* Add optional illustration or image here */}
            </div>
          </div>
        </div>

        {/* Video Background */}
        <div className="absolute inset-0 -z-10 opacity-20 dark:opacity-10 pointer-events-none">
          <video
            className="w-full h-full object-cover"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/home/cards-video.webm"
          />
          {/* Optionally add dark overlay */}
          <div className="absolute inset-0 bg-white dark:bg-black opacity-10" />
        </div>
      </div>

      {/* Certificate Section */}
      <div className="text-center mt-10 md:mt-32">
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-semibold text-[#00d38d] mb-4">
          Earn a certificate of completion
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg md:text-2xl">
          Show your network you’ve done the work by earning a certificate of
          completion for each course or path you finish.
        </p>
      </div>
    </>
  )
}

export default LearningPlatform
