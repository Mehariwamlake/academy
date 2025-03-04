import React from 'react';

function Skill_gain() {
    return (
        <>
            <div className="flex flex-col md:flex-row items-center justify-center px-6 py-12 space-y-12 md:space-y-0 md:space-x-12 text-center bg-gradient-to-b from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 md:mt-20">
                <div className="flex-1">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white mb-10">
                        Learn Software Development <span className="text-[#00d38d]">from the ground up</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Our full-time, intensive program will first introduce you to the foundations of Computer Science, then specialize in what drives you.
                        Our collaborative, project-based environment makes every student real-world ready after graduating.
                    </p>
                </div>

                <div className="flex-1 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-6 text-left pl-4">Skills You will Gain</h2>
                    <ul className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 list-disc list-inside space-y-4 text-left">
                        <li>Read and write basic programming languages</li>
                        <li>Understand the basics of computer science</li>
                        <li>Build static and dynamic websites</li>
                        <li>Launch a website on a server</li>
                        <li>Collaborate with other developers</li>
                    </ul>
                </div>
            </div>
        </>
    );
}

export default Skill_gain;
