"use client";

import { useState } from "react";

interface CategoryButtonProps {
  text: string;
  icon: string;
  description: string;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ text, icon, description }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:scale-105">
      <div
        className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-300"
        onClick={toggleDropdown}
      >
        <span className="text-2xl">{icon}</span>
        <span className="text-gray-800 dark:text-white font-semibold text-lg">{text}</span>
        <span className="text-gray-500 dark:text-gray-400 text-xl">{isOpen ? "▲" : "▼"}</span>
      </div>
      {isOpen && (
        <div className="p-5 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 rounded-b-lg transition-all duration-300 ease-in-out">
          <p>{description}</p>
        </div>
      )}
    </div>
  );
};

export default CategoryButton;
