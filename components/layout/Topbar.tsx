"use client";

import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { useCallback, useEffect, useState } from "react";
import { useUserStore } from "@/features/auth/store/userStore";
import { fetchUser } from "@/features/auth/fetchUser";
import { 
  Avatar,
  AvatarFallback,
  AvatarImage,
 } from "@/components/ui/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { logOut } from "@/features/auth/nextjs/actions";
import { Switch } from "@/components/ui/switch"

import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";


const Topbar = () => {
  const {  i18n } = useTranslation("translation");
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering logic
  }, []);
  console.log(isClient)

  // Function to change language
  const changeLanguage = useCallback((lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  }, [i18n]);
  

  // Load saved language preference
  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) {
      changeLanguage(savedLang);
    }
  }, [changeLanguage]); // ✅ Now depends on memoized function
  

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


  const { theme, setTheme } = useTheme();



  const topRoutes = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about-us" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Scholarship", path: "/scholarship" },
    { label: "Courses", path: "/courses" },

  ];



  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto px-[10px]">
        {/* Logo */}

        <Link href="/" className="flex-shrink-0">
          <Image
            src="/logo.png"
            height={70}
            width={150}
            alt="logo"
            className="object-contain max-h-12 sm:max-h-16 "
          />
        </Link>

        {/* Right Side Icons and Menu */}
        <div className="w-[600px] h-full flex flex-row items-center justify-between md:mr-20">
          <div className="flex items-center justify-between w-full h-auto border border-[#7042f861] bg-[#0300145e] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
            {/* Desktop Links (Hidden on mobile) */}
            <div className="hidden sm:flex w-[600px] h-full items-center justify-between md:mr-20">
              {topRoutes.map((route) => (
                <Link
                  href={route.path}
                  key={route.path}
                  className="text-lg font-medium text-white dark:text-gray-300 hover:text-[#00d38d] dark:hover:text-[#00d38d]"
                >
                  {route.label}
                </Link>
              ))}
            </div>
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
        <div className="flex flex-row gap-5">
          {/* Auth Button */}
          {user ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar>
                    <AvatarImage src="/avatar_placeholder.jpg"></AvatarImage>
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Billing</DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>🌞</span>
                    <Switch
                      checked={theme === "dark"}
                      onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                    />
                    <span>🌙</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span className="mr-2">EN</span>
                    <Switch
                      checked={i18n.language === "am"} // Toggle based on language
                      onCheckedChange={(checked) => changeLanguage(checked ? "am" : "en")}
                    />
                    <span className="ml-2">AM</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={async () => await logOut()}>
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>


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
    </div>
  );
};

export default Topbar;
