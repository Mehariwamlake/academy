"use client";

import { Settings } from "lucide-react";
import SidebarRoutes from "./SidebarRoutes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";


const Sidebar = () => {
  const pathname = usePathname();
  const isActive = pathname === "/settings";

  return (
    <div className="mt-[50px] pt-4 h-full flex flex-col overflow-y-auto bg-secondary md:bg-background w-[250px]">
      {/* Adding mt-[80px] to provide space for the top bar */}

      <SidebarRoutes />
      <div className="flex flex-col justify-center items-center mt-auto mb-2 mx-3">
        <Button
          asChild
          variant={"ghost"}
          size={"lg"}
          className={cn(
            "flex items-center justify-start w-full gap-x-3 px-4 py-[26px] text-muted-foreground text-sm mx-3  overflow-hidden font-[500] transition-all duration-300 rounded-none hover:scale-1 group",
            isActive
              ? "text-primary opacity-100 hover:bg-primary/10 hover:text-primary"
              : ""
          )}
        >
          <Link href={"/learning/settings"}>
            <span
              className={cn(
                "p-[6px] rounded-[6px] transition-all duration-300",
                isActive
                  ? "bg-primary/25 group-hover:bg-primary/5 text-primary"
                  : "bg-accent text-muted-foreground group-hover:text-foreground"
              )}
            >
              <Settings className="w-5 h-5" />
            </span>
            Settings
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
