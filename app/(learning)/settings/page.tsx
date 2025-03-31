"use client";
import { useTheme } from "next-themes";
import { Separator } from "@/components/ui/separator";


function Page() {
  const { theme, setTheme } = useTheme();
  

  return (
    <div className="w-full p-10 lg:p-22  bg-transparent min-h-screen rounded-t-3xl md:rounded-tl-3xl">
      <div className="container max-w-[770px]">
        <div className="flex flex-col mb-6 md:gap-1 items-center sm:items-start">
          <h1 className="text-lg font-semibold sm:text-xl md:text-2xl sm:font-bold">
            My Settings
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Change your settings, and customize the website!
          </p>
        </div>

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


      </div>
    </div>
  );
}

export default Page;
