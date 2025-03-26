"use client";


import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Topbar = () => {





  const topRoutes = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Scholarship", path: "/scholarship" },
    { label: "Courses", path: "/courses" },
  ];

 

  return (
    <div className="flex justify-between items-center p-4 bg-[#F2F0EF] dark:bg-gray-900">
      {/* Logo */}
      <Link href="/" className="flex-shrink-0">
        <Image
          src="/logo.png"
          height={70}
          width={150}
          alt="logo"
          className="object-contain max-h-12 sm:max-h-16"
        />
      </Link>

      {/* Right Side Icons and Menu */}
      <div className="flex items-center gap-4">
        {/* Desktop Links (Hidden on mobile) */}
        <div className="hidden sm:flex gap-8">
          {topRoutes.map((route) => (
            <Link
              href={route.path}
              key={route.path}
              className="text-lg font-medium text-[#231f20] dark:text-gray-300 hover:text-[#00d38d] dark:hover:text-[#FDAB04]"
            >
              {route.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        <div className="sm:hidden">
          <Sheet>
            <SheetTrigger>
              <Menu className="w-6 h-6 text-gray-900 dark:text-gray-300" />
            </SheetTrigger>
            <SheetContent className="flex flex-col gap-4 p-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-300">
              {/* Top Routes */}
              <div className="flex flex-col gap-4">
                {topRoutes.map((route) => (
                  <Link
                    href={route.path}
                    key={route.path}
                    className="text-lg font-medium hover:text-[#00d38d] dark:hover:text-[#FDAB04]"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>

             
            </SheetContent>
          </Sheet>
        </div>

        
         
      </div>
    </div>
  );
};

export default Topbar;
