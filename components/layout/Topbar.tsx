"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { Menu, Search, Sun, Moon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Topbar = () => {
  const { theme, setTheme } = useTheme();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const pathName = usePathname();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const topRoutes = [
    { label: "Learning", path: "/learning/dashboard" },
  ];

  const sidebarRoutes = [
    { label: "Courses", path: "/instructor/courses" },
    { label: "Performance", path: "/instructor/performance" },
  ];

  const [searchInput, setSearchInput] = useState("");

  const handleSearch = () => {
    if (searchInput.trim() !== "") {
      router.push(`/search?query=${searchInput}`);
    }
    setSearchInput("");
  };

  return (
    <div
      className={`flex justify-between items-center p-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700`}
    >
      {/* Logo */}
      <Link href="/">
        <Image src="/logo.png" height={80} width={160} alt="logo" />
      </Link>

      {/* Search Bar (Hidden on smaller screens) */}
      <div className="hidden md:flex w-[400px] rounded-full">
        <input
          className="flex-grow bg-[#FFF8EB] dark:bg-gray-800 rounded-l-full border-none outline-none text-sm pl-4 py-2 text-gray-900 dark:text-gray-300"
          placeholder="Search for courses"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button
          className="bg-[#FDAB04] rounded-r-full border-none outline-none cursor-pointer px-4 py-2 hover:bg-[#FDAB04]/80"
          disabled={searchInput.trim() === ""}
          onClick={handleSearch}
          aria-label="Search"
        >
          <Search className="h-4 w-4 text-white" />
        </button>
      </div>

      {/* Right Side Icons and Menu */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          aria-label="Toggle Theme"
          onClick={toggleTheme}
          className={`flex items-center p-2 rounded-full transition-colors duration-300 ${
            theme === "light" ? "bg-yellow-500 text-white" : "bg-gray-800 text-white"
          } hover:opacity-80 focus:outline-none`}
        >
          {theme === "light" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        {/* Desktop Links (Hidden on mobile) */}
        <div className="hidden sm:flex gap-4">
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

        {/* Mobile Menu */}
        <div className="sm:hidden">
          <Sheet>
            <SheetTrigger>
              <Menu className="w-5 h-5 text-gray-900 dark:text-gray-300" />
            </SheetTrigger>
            <SheetContent className="flex flex-col gap-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-300">
              {/* Top Routes */}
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

              {/* Sidebar Routes */}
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

        {/* Auth Button */}
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/sign-in" />
        ) : (
          <Link href="/sign-in">
            <Button className="text-sm">Sign In</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Topbar;
