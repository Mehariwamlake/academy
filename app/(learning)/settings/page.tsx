"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { canCreateCourses } from "@/features/courses/permissions/courses";
import { useEffect, useState } from "react";
import { getCurrentUser } from "@/features/auth/nextjs/currentUser";

function Page() {
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<{ id?: string; publicMetadata?: { role?: string } } | null>(null);

  useEffect(() => {
    async function fetchUser() {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    }
    fetchUser();
  }, []);

  useEffect(() => {
    if (!user?.id) {
      redirect("/");
    }
  }, [user]);

  return (
    <div className="w-full p-10 lg:p-22  bg-secondary min-h-screen rounded-t-3xl md:rounded-tl-3xl">
      <div className="container max-w-[770px]">
        <div className="flex flex-col mb-6 md:gap-1 items-center sm:items-start">
          <h1 className="text-lg font-semibold sm:text-xl md:text-2xl sm:font-bold">
            My Settings
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Change your settings, and customize the website!
          </p>
        </div>

        {user && canCreateCourses({ role: user.publicMetadata?.role as "user" | "admin" | undefined }) && (
          <div className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <h1 className="text-lg font-semibold">Teacher</h1>
              <p>You are a teacher you can go to the teacher dashboard</p>
            </div>
            <div>
              <Button asChild>
                <Link href="/admin" className="w-full">
                  Dashboard
                </Link>
              </Button>
            </div>
          </div>
        )}

        <h1 className="text-xl">Edit user profile</h1>

        <div className="py-4">
          <h3 className="text-lg font-medium">Appearance</h3>
          <p className="text-sm text-muted-foreground">
            Customize the appearance of the app. Automatically switch between
            day and night themes.
          </p>

          <div className="flex pt-4 gap-4 items-center flex-wrap">
            <button disabled={theme === "light"} onClick={() => setTheme("light")}>
              Light Mode
            </button>
            <button disabled={theme === "dark"} onClick={() => setTheme("dark")}>
              Dark Mode
            </button>
            <button disabled={theme === "system"} onClick={() => setTheme("system")}>
              System
            </button>
          </div>
        </div>

        <Separator className="mb-10" />

        <Alert
          variant="destructive"
          className="flex justify-between items-center dark:text-red-600 dark:border-red-600"
        >
          <div className="flex flex-col">
            <div className="flex gap-1 items-start">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Danger Zone</AlertTitle>
            </div>
            <AlertDescription>Do you want to sign out from your account?</AlertDescription>
          </div>
        </Alert>
      </div>
    </div>
  );
}

export default Page;
