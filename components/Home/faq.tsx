"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaRegClock, FaLaptop, FaMoneyBill, FaRedo, FaHeart } from "react-icons/fa"; // Import icons

import CategoryButton from "../custom/CategoryButton";

export default function FaqList() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:px-16">
      <div className="text-center md:text-left md:max-w-md">
        {/* Interactive motion.h1 */}
        <motion.h1
          className="text-3xl md:text-4xl font-semibold text-gray-800 dark:text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05, color: "#fbbf24" }}  // Interactive hover effect
          transition={{ duration: 0.5 }}
        >
          Frequently asked questions about Tech Vision
        </motion.h1>

        {/* Interactive motion.p */}
        <motion.p
          className="text-gray-600 dark:text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.03 }}  // Subtle hover effect to scale the paragraph
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          We have answers to your coding bootcamp questions.
        </motion.p>

        <motion.p
          className="text-gray-600 mt-4 dark:text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.03 }}  // Subtle hover effect for another paragraph
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Explore our frequently asked questions in the sections provided below and reach out to our team if you are unable to find the answers you were looking for.
        </motion.p>
      </div>

      <motion.div
        className="mt-8 md:mt-0 flex flex-col space-y-4 w-full md:w-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <CategoryButton
          text="Where are the bootcamps located?"
          icon={<FaMapMarkerAlt className="text-2xl" />}
          description="For in-person sessions: Ayer Tena, Taxi Tera, Select Building, 1st Floor, Room 117. For virtual/online sessions: You can choose your preferred location."
        />
        <CategoryButton
          text="How long is the bootcamp?"
          icon={<FaRegClock className="text-2xl" />}
          description="For HTML and CSS, it will take only two months. For the career path, it will take 8 months to 1 year and 3 months, depending on the path you choose."
        />
        <CategoryButton
          text="Do I have to know how to code before I apply?"
          icon={<FaHeart className="text-2xl" />}
          description="The short answer is “no”. ... but it is always a good sign if somebody has made some strides towards learning the craft on their own. A lot of our students start teaching themselves online and decide to take the next steps with our program. What we really care about is your natural aptitude because when we have the right raw materials, we can make a great programmer."
        />
        <CategoryButton
          text="Do I need to provide my own computer?"
          icon={<FaLaptop className="text-2xl" />}
          description="Yes, every student who enrolls will need to ensure they have access to a laptop and internet for the duration of the program."
        />
        <CategoryButton
          text="How much does it cost?"
          icon={<FaMoneyBill className="text-2xl" />}
          description="For online 1000 birr per month, for in-person 1500 birr per month. Scholarships are available."
        />
        <CategoryButton
          text="If I do not get accepted, can I reapply?"
          icon={<FaRedo className="text-2xl" />}
          description="Yes, you may apply again."
        />
        <CategoryButton
          text="How quickly will I know if I have been accepted to the program?"
          icon={<FaRedo className="text-2xl" />}
          description="You will be notified in 7-10 business days whether or not you have been accepted."
        />
      </motion.div>
    </div>
  );
}
