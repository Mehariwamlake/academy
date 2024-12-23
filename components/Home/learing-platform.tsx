import React from 'react'
import CodeEditor from '@/app/(course)/courses/[courseId]/sections/[sectionId]/editor/_components/codeEditor'
import { FaMapMarkerAlt, FaRegClock, FaLaptop, FaHeart } from "react-icons/fa"; // Import icons
import CategoryButton from '../custom/CategoryButton';

function LearingPlatform() {
    return (
        <div className='container mx-auto p-4 md:mb-24'>
            <div className='md:mb-10'>
                <h1 className='text-3xl md:text-4xl font-semibold text-gray-800 dark:text-white mb-4 text-center' >
                    Hands-on Learing Platform

                </h1>
            </div>
            <div className='flex md:flex-row flex-col justify-between '>
                <div className='md:w-1/2 md:mt-20'>
                    <CategoryButton
                        text="AI-powered learning platform"
                        icon={<FaMapMarkerAlt className="text-2xl" />}
                        description="A smart platform offering tailored learning paths, real-time feedback, and AI-driven insights. Accelerate skill mastery with adaptive tools and resources."
                    />
                    <CategoryButton
                        text="Learn by Instructor"
                        icon={<FaRegClock className="text-2xl" />}
                        description="Interactive, expert-led sessions to master web development concepts and best practices. Gain personalized guidance and insights from industry professionals."
                    />
                    <CategoryButton
                        text="Real-world Projects"
                        icon={<FaHeart className="text-2xl" />}
                        description="Hands-on experience building functional websites and applications, applying modern tools and technologies. Develops practical skills and a portfolio to showcase expertise."
                    />
                    <CategoryButton
                        text="Assessment & Certification"
                        icon={<FaLaptop className="text-2xl" />}
                        description="A structured process to evaluate skills, knowledge, or performance, followed by awarding credentials to recognize proficiency. It ensures validation of competencies for personal and professional growth."
                    />
                </div>
                <div className='md:w-1/2  flex justify-end'>
                    <CodeEditor />
                </div>


            </div>

            <div className='text-center mt-10 md:mt-32'>
                <h1 className='text-3xl md:text-5xl font-semibold text-[#00d38d] dark:text-white mb-4 text-center' >
                    Earn a certificate of completion
                </h1>
                <p className='text-gray-600 dark:text-gray-300 text-lg md:text-2xl'>
                    Show your network you have done the work by earing a certificate of completion for each course or path you finish
                </p>
            </div>

        </div>
    )
}

export default LearingPlatform