"use client";

import { Category } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string | null;
}

const Categories = ({ categories, selectedCategory }: CategoriesProps) => {
  const router = useRouter();

  const onClick = (categoryId: string | null) => {
    router.push(categoryId ? `/categories/${categoryId}` : "/");
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center px-2 md:px-4 my-6 md:my-10">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        onClick={() => onClick(null)}
        className={`transition duration-300 ease-in-out ${
          selectedCategory === null
            ? "bg-gray-800 text-white"
            : "bg-transparent text-gray-400 border-gray-600 hover:bg-gray-700 hover:text-white"
        } px-3 py-2 text-sm md:text-base`}
      >
        All Categories
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "outline"}
          onClick={() => onClick(category.id)}
          className={`transition duration-300 ease-in-out ${
            selectedCategory === category.id
              ? "bg-gray-800 text-white"
              : "bg-transparent text-gray-400 border-gray-600 hover:bg-gray-700 hover:text-white"
          } px-3 py-2 text-sm md:text-base`}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
};

export default Categories;
