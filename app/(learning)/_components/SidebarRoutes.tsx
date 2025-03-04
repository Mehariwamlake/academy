"use client";

import { ArrowLeft, BarChart, Compass, List, Plus } from "lucide-react";
import SidebarItem from "./SidebarItem";
import { usePathname } from "next/navigation";
import { MdOutlineLeaderboard } from "react-icons/md";
import { PiStudent } from "react-icons/pi";
import { cn } from "@/lib/utils";
import { BiShoppingBag } from "react-icons/bi";
import { BiHome } from "react-icons/bi";

const guestRoutes = [
  {
    icon: BiHome,
    label: "Home",
    href: "/"
  },
  {
    icon: PiStudent,
    label: "Dashboard",
    href: "/dashboard"
  },
  {
    icon: Compass,
    label: "Courses",
    href: "/courses"
  },
  {
    icon: MdOutlineLeaderboard,
    label: "Leaderboard",
    href: "/leaderboard"
  },
  {
    icon: BiShoppingBag,
    label: "Workspaces",
    href: "/workspaces"
  },
  {
    icon: BiShoppingBag,
    label: "Interview",
    href: "/interview"
  },
]
const teacherRoutes = [
  {
    icon: ArrowLeft,
    label: "Student Dashboard",
    href: "/dashboard"
  },
  {
    icon: Plus,
    label: "Create a Course",
    href: "/instructor/create"
  },
  {
    icon: List,
    label: "My Courses",
    href: "/teacher/courses"
  },
  {
    icon: BarChart,
    label: "Analytics",
    href: "/teacher/analytics"
  },
]

const SidebarRoutes = () => {
  const pathname = usePathname();
  const isTecacherPage = pathname?.includes("/teacher");
  const routes = isTecacherPage ? teacherRoutes : guestRoutes;

  return ( 
    <div className={cn("flex flex-col w-full py-6 gap-2")}>
      {routes.map((route, index) => (
        <SidebarItem
          key={index}
          icon={route.icon}
          label={route.label}
          href={route.href}
        />
      ))}
    </div>
   );
}
 
export default SidebarRoutes;