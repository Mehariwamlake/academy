'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';

export default function AboutUsComponent() {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const teamCardHover = {
    hover: { scale: 1.05, rotate: 2, transition: { duration: 0.3 } },
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-12 px-6 lg:px-16 text-gray-900 dark:text-gray-100">
      {/* Header Section */}
      <motion.section
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
          About Us
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Welcome to our e-learning platform, where we are committed to empowering aspiring software engineers with the knowledge and skills they need to succeed. Our mission is to bridge the gap between education and industry needs.
        </p>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Our mission is to make high-quality software engineering education accessible to everyone, regardless of background or location. We believe in a practical, hands-on approach to learning that prepares our students for real-world challenges.
        </p>
      </motion.section>

      {/* Values Section */}
      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
          Our Values
        </h2>
        <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
          <motion.li whileHover={{ scale: 1.05 }}>
            <strong>Innovation:</strong> We strive to continuously improve and innovate in the field of education.
          </motion.li>
          <motion.li whileHover={{ scale: 1.05 }}>
            <strong>Accessibility:</strong> Education should be available to everyone, regardless of financial or social barriers.
          </motion.li>
          <motion.li whileHover={{ scale: 1.05 }}>
            <strong>Excellence:</strong> We are committed to maintaining a high standard of quality in our curriculum and resources.
          </motion.li>
          <motion.li whileHover={{ scale: 1.05 }}>
            <strong>Community:</strong> We believe in fostering a collaborative and supportive learning environment.
          </motion.li>
        </ul>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
          Meet the Team
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Our team is made up of passionate educators, software engineers, and industry experts who are dedicated to delivering the best learning experience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <TeamMember name="Mehariw Amlake" role="Co-Founder & CEO" image="/5x5.jpg" hoverEffect={teamCardHover} />
          <TeamMember name="John Smith" role="Head of Curriculum" image="/avatar_placeholder.jpg" hoverEffect={teamCardHover} />
          <TeamMember name="Alice Johnson" role="Software Engineer" image="/avatar_placeholder.jpg" hoverEffect={teamCardHover} />
          <TeamMember name="Yared Taku" role="UI/UX Designer" image="/avatar_placeholder.jpg" hoverEffect={teamCardHover} />
        </div>
      </motion.section>
    </div>
  );
}

// Team Member Card Component
interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  hoverEffect: Variants; // Use the Variants type from framer-motion
}

function TeamMember({ name, role, image, hoverEffect }: TeamMemberProps) {
  return (
    <motion.div
      className="text-center bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4"
      variants={hoverEffect}
      whileHover="hover"
    >
      <Image src={image} alt={name} width={100} height={100} className="rounded-full mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        {name}
      </h3>
      <p className="text-gray-500 dark:text-gray-400">{role}</p>
    </motion.div>
  );
}
