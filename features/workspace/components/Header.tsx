import { currentUser } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import { Code2,} from "lucide-react";
import { SignedIn } from "@clerk/nextjs";
import ThemeSelector from "./ThemeSelector";
import RunButton from "./RunButton";


import LanguageSelector from "./LanguageSelector";
import CodeQuestionSelector from "./CodeQuestionSelector";

async function Header() {
  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
  const user = await currentUser();
  

  const convexUser = await convex.query(api.users.getUser, {
    userId: user?.id || "",
  });
 
  return (
    <div className="relative z-10">
      <div
        className="flex items-center lg:justify-between justify-center 
         backdrop-blur-xl p-2 mb-2 rounded-lg"
      >
        <div className="hidden lg:flex items-center gap-8">
          

          {/* Navigation */}
          <nav className="flex items-center space-x-1">
            <Link
              href="/workspaces/snippets"
              className="relative group flex items-center gap-2 px-4 py-1.5 rounded-lg text-gray-300 bg-gray-800/50 
                hover:bg-blue-500/10 border border-gray-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/10 
                to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <Code2 className="w-4 h-4 relative z-10 group-hover:rotate-3 transition-transform" />
              <span
                className="text-sm font-medium relative z-10 group-hover:text-white
                 transition-colors"
              >
                Snippets
              </span>
            </Link>
          </nav>
          <SignedIn>
            <RunButton />
          </SignedIn>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <CodeQuestionSelector />
            <ThemeSelector />
            <LanguageSelector hasAccess={Boolean(convexUser?.isPro)} />
          </div>

          

          

       
        </div>
      </div>
    </div>
  );
}
export default Header;
