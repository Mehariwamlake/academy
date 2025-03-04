import { auth, clerkClient } from "@clerk/nextjs/server";
import NavbarRoutesClient from "./NavbarRoutesClient";
import { redirect } from "next/navigation";
import Image from "next/image";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import LogOutButton from "./LogOutButton";
import { canCreateCourses } from "@/features/courses/permissions/courses";

const NavbarRoutes = async () => {
  const { userId } = auth();
  if (!userId) {
    return redirect("/");
  }
  const user = await clerkClient.users.getUser(userId);
  

  return (
    <div className="flex gap-x-2 ml-auto items-center justify-end w-full">
      <NavbarRoutesClient />
      <div className="flex items-center justify-center bg-secondary rounded-full py-2 px-2 pl-4">
        
        <div className="border-l border-border/50 flex items-center gap-2 pl-2">
          {user.hasImage ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Image
                  height={140}
                  width={140}
                  src={user.imageUrl}
                  alt="logo"
                  className="h-10 w-10 rounded-full group-hover:rounded-3xl !transition-all !duration-600 cursor-pointer hover:border-2 border-primary"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="mr-6 mt-2">
                <DropdownMenuItem asChild>
                  <Link href={"/learning/settings"}>Settings</Link>
                </DropdownMenuItem>

                {canCreateCourses({ role: user?.publicMetadata?.role }) && (
                  <DropdownMenuItem asChild>
                    <Link href="/instructor/courses" className="w-full pr-5">
                      Teacher Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <LogOutButton />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Image
              height={140}
              width={140}
              src={`https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=random`}
              alt="logo"
              className="h-10 w-10 rounded-full"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default NavbarRoutes;
