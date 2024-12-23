"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Topbar = () => {
  const { isSignedIn } = useAuth();
  const pathName = usePathname();



  const topRoutes = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Scholarship", path: "/scholarship" },
  ];

  const sidebarRoutes = [
    { label: "Courses", path: "/instructor/courses" },
    { label: "Performance", path: "/instructor/performance" },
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

              {/* Sidebar Routes */}
              {pathName.startsWith("/instructor") && (
                <div className="flex flex-col gap-4 mt-4 border-t pt-4 border-gray-300 dark:border-gray-600">
                  {sidebarRoutes.map((route) => (
                    <Link
                      href={route.path}
                      key={route.path}
                      className="text-lg font-medium hover:text-[#00d38d] dark:hover:text-[#FDAB04]"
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
          <>
            <Link href="/learning/dashboard">
              <Button className="text-sm rounded-full md:h-11 md:px-8">
                Get Started
              </Button>
            </Link>
            <div className="hidden sm:flex">
              <UserButton afterSignOutUrl="/sign-in"/>
            </div>
            
          </>
        ) : (
          <Link href="/sign-in">
            <Button className="text-sm" size="lg">
              Sign In
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Topbar;
