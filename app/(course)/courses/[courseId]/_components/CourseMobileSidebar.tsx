'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion"; // For smooth animations
import { Section, Course, Progress } from "@prisma/client";
import Link from "next/link";
import { Menu } from "lucide-react";

interface CourseMobileSidebarProps {
  course: Course & {
    chapters: (Section & {
      userProgress: Progress[] | null;
    })[];
  };
  progressCount: number;
}

const CourseMobileSidebar = ({
  course,
  progressCount,
}: CourseMobileSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Toggle Button */}
      <Button
        onClick={toggleSidebar}
        variant="outline"
        size="icon"
        className="flex lg:hidden fixed top-4 left-4 z-50 bg-secondary hover:bg-secondary/80 text-primary shadow-md"
      >
         <Menu />
      </Button>

      {/* Sidebar */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? "0%" : "-100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 left-0 h-full w-[20rem] bg-[#F9FAFB] dark:bg-[#1F2937] shadow-xl z-40 flex flex-col p-4"
      >
        {/* Sidebar Header */}
        <div className="flex flex-col items-start gap-4">
          <h2 className="text-xl font-bold text-primary dark:text-white">
            {course.title}
          </h2>
          <div className="w-full rounded-full bg-primary/10 dark:bg-primary/20">
            <div
              className="h-2 bg-primary rounded-full"
              style={{ width: `${progressCount}%` }}
            ></div>
          </div>
          <p
            className={`text-sm font-medium ${
              progressCount === 100
                ? "text-green-500"
                : "text-muted-foreground dark:text-gray-400"
            }`}
          >
            {progressCount}% Complete
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-3 mt-6">
          <Link
            href={`/courses/${course.id}/overview`}
            className="block px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
          >
            Overview
          </Link>

          {course.chapters.map((chapter) => (
            <Link
              key={chapter.id}
              href={`/courses/${course.id}/sections/${chapter.id}`}
              className="block px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
            >
              {chapter.title}
            </Link>
          ))}
        </nav>
      </motion.div>

      {/* Backdrop for when the sidebar is open */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default CourseMobileSidebar;
