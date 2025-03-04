"use client";

import { motion } from "framer-motion";
import { useState } from "react"; // Import the FAQItem component
import FAQItem from "../../../components/custom/FAQItem";

export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // Track the currently open FAQ item

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index); // Toggle the FAQ item
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:px-16">
      <div className="text-center md:text-left md:max-w-lg mx-auto">
        {/* Interactive motion.h1 */}
        <motion.h1
          className="text-3xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05, color: "#00d38d" }} // Interactive hover effect
          transition={{ duration: 0.5 }}
        >
          Frequently Asked Questions About Tech Vision
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          We have compiled everything you need to know about coding bootcamps and our programs.
        </motion.p>

        <motion.p
          className="text-gray-600 dark:text-gray-300 text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Browse through the sections below to explore common questions, detailed answers, and helpful insights.
        </motion.p>
      </div>

      {/* FAQ Section */}
      <motion.div
        className="mt-8 md:mt-0 flex flex-col space-y-4 w-full md:w-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        {/* Pass questions and answers as props */}
        <FAQItem
          index={1}
          question="Where are the bootcamps located?"
          answer="For in-person sessions: Ayer Tena, Taxi Tera, Select Building, 1st Floor, Room 117. For virtual/online sessions: You can choose your preferred location."
          isOpen={openIndex === 1}
          toggleFAQ={toggleFAQ}
        />

        <FAQItem
          index={2}
          question="How long is the bootcamp?"
          answer="For HTML and CSS, it will take only two months. For the career path, it will take 8 months to 1 year and 3 months, depending on the path you choose."
          isOpen={openIndex === 2}
          toggleFAQ={toggleFAQ}
        />

        <FAQItem
          index={3}
          question="Do I have to know how to code before I apply?"
          answer="The short answer is 'no'. ... but it is always a good sign if somebody has made some strides towards learning the craft on their own."
          isOpen={openIndex === 3}
          toggleFAQ={toggleFAQ}
        />

        <FAQItem
          index={4}
          question="Do I need to provide my own computer?"
          answer="Yes, every student who enrolls will need to ensure they have access to a laptop and internet for the duration of the program."
          isOpen={openIndex === 4}
          toggleFAQ={toggleFAQ}
        />

        <FAQItem
          index={5}
          question="How much does it cost?"
          answer="For online 1000 birr per month, for in-person 1500 birr per month. Scholarships are available."
          isOpen={openIndex === 5}
          toggleFAQ={toggleFAQ}
        />
         <FAQItem
          index={6}
          question="If I do not get accepted, can I reapply?"
          answer="Yes, you may apply again."
          isOpen={openIndex === 6}
          toggleFAQ={toggleFAQ}
        />
        <FAQItem
          index={7}
          question="How quickly will I know if I have been accepted to the program?"
          answer="You will be notified in 7-10 business days whether or not you have been accepted."
          isOpen={openIndex === 7}
          toggleFAQ={toggleFAQ}
        />
      </motion.div>
    </div>
  );
}
