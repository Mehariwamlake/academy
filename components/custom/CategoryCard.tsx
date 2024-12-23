'use client';
import { useState } from "react";

interface CategoryCardProps {
  title: string;
  icon: JSX.Element;
  description: string;
}

const CategoryCard = ({ title, icon, description }: CategoryCardProps) => {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);

  const toggleDescription = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  return (
    <div className="flex flex-col  dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-lg transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">{icon}</div>
          <h3 className="text-xl font-semibold text-[#231f20] dark:text-[#F2F0EF]">{title}</h3>
        </div>
        <button
          onClick={toggleDescription}
          className="text-sm text-[#00d38d] hover:text-[#00b07a] focus:outline-none"
        >
          {isDescriptionVisible ? "Hide Details" : "Show Details"}
        </button>
      </div>
      {isDescriptionVisible && (
        <p className="text-[#231f20] dark:text-[#F2F0EF] mt-4 transition-opacity">{description}</p>
      )}
    </div>
  );
};

export default CategoryCard;
