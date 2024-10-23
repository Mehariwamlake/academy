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
    <div className="flex flex-wrap px-4 gap-5 justify-center my-10">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        onClick={() => onClick(null)}
        className={`transition duration-300 ease-in-out ${
          selectedCategory === null
            ? "bg-gray-800 text-white"
            : "bg-transparent text-gray-400 border-gray-600 hover:bg-gray-700 hover:text-white"
        }`}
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
          }`}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
};

export default Categories;
