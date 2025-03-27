"use client";

import { Loader2, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { useEffect } from "react";
import { useUserStore } from "@/features/auth/store/userStore";
import { fetchUser } from "@/features/auth/fetchUser";

const Topbar = () => {
  const { user, setUser, clearUser } = useUserStore();
    useEffect(() => {
      const fetchUserData = async () => {
        const fetchedUser = await fetchUser(); // Replace with your fetch logic
  
        if (fetchedUser) {
          setUser(fetchedUser); // Set the user if valid
        } else {
          clearUser(); // Clear user if fetchedUser is null or invalid
        }
      };
  
      fetchUserData();
  
      return () => {
        clearUser();  // Clear user data on component unmount
      };
    }, [setUser, clearUser]);
  
    




  const topRoutes = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Scholarship", path: "/scholarship" },
 
  ];

  if (!user) return <Loader2></Loader2>;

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
                
        {/* Auth Button */}
        {user ? (
          <>
            <Link href="/courses">
            
              <Button className="text-sm rounded-full md:h-11 md:px-8">
                
                Get Started
              </Button>
            </Link>
            
            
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
