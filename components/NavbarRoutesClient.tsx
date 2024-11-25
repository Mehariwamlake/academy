"use client";

import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import Link from "next/link";


const NavbarRoutesClient = () => {
  const pathname = usePathname();
  const isTecacherPage = pathname?.startsWith("/teacher");
  const isPlayerPage = pathname?.includes("/courses");
  

  return (
    <>
      {isTecacherPage || isPlayerPage ? (
        <Button variant={"ghost"} asChild>
          <Link href="/learning/dashboard">
            <LogOut className="h-4 w-4 mr-2" />
            Exit
          </Link>
        </Button>
      ) : null}
    </>
  );
};

export default NavbarRoutesClient;
