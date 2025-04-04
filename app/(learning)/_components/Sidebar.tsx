"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Inbox,
  Search,
  Settings,
  Accessibility,
  Plus,
  Minus,
  User2,
  Command,


} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarHeader,

} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,

} from "@/components/ui/collapsible";
import { useUserStore } from "@/features/auth/store/userStore";
import { fetchUser } from "@/features/auth/fetchUser";
import { useEffect } from "react";
import { NavUser } from "./nav-user";



const data = {
  navMain: [
    {
      title: "Home",
      url: "/home",
      icon: Home,
    },
    {
      title: "Courses",
      url: "/courses",
      icon: Inbox,
    },
    {
      title: "Play Ground",
      url: "/workspaces",
      icon: Home,
      items: [
        {
          title: "WorkSpace",
          url: "/workspaces",
          icon: Inbox,
        },
        {
          title: "Snippets",
          url: "/workspaces/snippets",
          icon: Inbox,
        },
        {
          title: "Profile",
          url: "/workspaces/profile",
          icon: User2,
        },
      ],
    },

    {
      title: "LeaderBoard",
      url: "/leaderboard",
      icon: Search,
    },
    {
      title: "Interview",
      url: "/interview",
      icon: Accessibility,
    },
    {
      title: "Purchase History",
      url: "/purchases",
      icon: Accessibility,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    },
    {
      title: "Admin",
      url: "/admin",
      icon: Settings,
      requiresAdmin: true,
    },

  ],
}
export function LearningSidebar() {
  const pathname = usePathname();

  const { user, setUser, clearUser } = useUserStore();

  useEffect(() => {
    if (user) return; // 🔹 If user exists, don't fetch again

    const fetchUserData = async () => {
      const fetchedUser = await fetchUser(); // Replace with actual fetch logic

      if (fetchedUser) {
        setUser(fetchedUser); // Save user to store & localStorage
      } else {
        clearUser(); // Clear user if invalid
      }
    };

    fetchUserData();
  }, [user, setUser, clearUser]);

  const filteredItems = data.navMain.filter(
    (item) => !item.requiresAdmin || (user && user.role === 'admin')
  );

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Tech Vision</span>
                  <span className="truncate text-xs">Enterprise</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            Platform
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredItems.map((item, index) => {
                
                return item.items?.length ? ( // If item has sub-items, make it collapsible
                  <Collapsible key={item.title} defaultOpen={index === 1} className="group/collapsible">
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton>
                          <item.icon />
                          {item.title}
                          <Plus className="ml-auto group-data-[state=open]/collapsible:hidden" />
                          <Minus className="ml-auto group-data-[state=closed]/collapsible:hidden" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild isActive={pathname === subItem.url}>
                                <Link href={subItem.url}>
                                  <subItem.icon />
                                  {subItem.title}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                ) : (
                  // If the item has no sub-items, it should be a clickable link
                  <SidebarMenuItem key={item.title} >
                    <SidebarMenuButton asChild>
                      <Link href={item.url} >
                        <item.icon />
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>


      </SidebarContent>
      <NavUser />

    </Sidebar>
  );
};


