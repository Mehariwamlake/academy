"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { Menu, Search, Sun, Moon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,

  SheetTrigger,
} from "@/components/ui/sheet";

const Topbar = () => {
  const { theme, setTheme } = useTheme();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const pathName = usePathname();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  const topRoutes = [
    { label: "Instructor", path: "/instructor/courses" },
    { label: "Learning", path: "/learning" },
  ];

  const sidebarRoutes = [
    { label: "Courses", path: "/instructor/courses" },
    {
      label: "Performance",
      path: "/instructor/performance",
    },
  ];

  const [searchInput, setSearchInput] = useState("");

  const handleSearch = () => {
    if (searchInput.trim() !== "") {
      router.push(`/search?query=${searchInput}`);
    }
    setSearchInput("");
  };

  return (
    <div className="flex justify-between items-center p-4">
      <Link href="/">
        <Image src="/logo.png" height={100} width={200} alt="logo" />
      </Link>

      <div className="max-md:hidden w-[400px] rounded-full flex">
        <input
          className="flex-grow bg-[#FFF8EB] dark:bg-gray-800 rounded-l-full border-none outline-none text-sm pl-4 py-3 text-gray-900 dark:text-gray-300"
          placeholder="Search for courses"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="bg-[#FDAB04] rounded-r-full border-none outline-none cursor-pointer px-4 py-3 hover:bg-[#FDAB04]/80"
          disabled={searchInput.trim() === ""}
          onClick={handleSearch}
        >
          <Search className="h-4 w-4 text-white" />
        </button>
      </div>

      <div className="flex gap-6 items-center">
        <button
          onClick={toggleTheme}
          className={`flex items-center px-4 py-2 rounded-full transition-colors duration-300 ${theme === "light" ? "bg-yellow-500 text-white" : "bg-gray-800 text-white"
            } hover:opacity-80 focus:outline-none`}
        >
          {theme === "light" ? (
            <Sun className="w-5 h-5 mr-2" />
          ) : (
            <Moon className="w-5 h-5 mr-2" />
          )}
          <span>{theme === "light" ? "Light" : "Dark"}</span>
        </button>
        
        <div className="max-sm:hidden flex gap-6">
          {topRoutes.map((route) => (
            <Link
              href={route.path}
              key={route.path}
              className="text-sm font-medium text-gray-900 dark:text-gray-300 hover:text-[#FDAB04] dark:hover:text-[#FDAB04]"
            >
              {route.label}
            </Link>
          ))}
        </div>

        <div className="z-20 sm:hidden">
          <Sheet>
            <SheetTrigger>
              <Menu className="w-5 h-5 text-gray-900 dark:text-gray-300" />
            </SheetTrigger>
            <SheetContent className="flex flex-col gap-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-300">
              <div className="flex flex-col gap-4">
                {topRoutes.map((route) => (
                  <Link
                    href={route.path}
                    key={route.path}
                    className="text-sm font-medium hover:text-[#FDAB04] dark:hover:text-[#FDAB04]"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>

              {pathName.startsWith("/instructor") && (
                <div className="flex flex-col gap-4">
                  {sidebarRoutes.map((route) => (
                    <Link
                      href={route.path}
                      key={route.path}
                      className="text-sm font-medium hover:text-[#FDAB04] dark:hover:text-[#FDAB04]"
                    >
                      {route.label}
                    </Link>
                  ))}
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>

        {isSignedIn ? (
          <UserButton afterSignOutUrl="/sign-in" />
        ) : (
          <Link href="/sign-in">
            <Button>Sign In</Button>
          </Link>
        )}
      </div>


    </div>
  );
};

export default Topbar;
