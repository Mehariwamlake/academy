import Products from "@/features/home/components/Products";
import { Grid, Home, Layers, Search, Tag } from "lucide-react";
import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-transparent flex items-center justify-center px-4 sm:px-6 lg:px-16 xl:px-24">
      <div className="relative w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-20 lg:py-24 mt-24 sm:mt-36 lg:mt-48">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-sm text-gray-400 mb-6">
            <Home className="w-4 h-4" />
            Home
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r dark:from-gray-100 dark:to-gray-300 from-gray-400 to-gray-700 text-transparent bg-clip-text mb-6">
            Welcome To Tech Vision
          </h1>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400">
            We are changing the game to help you level-up your coding journey.
          </p>
        </div>

        {/* Filters Section */}
        <div className="relative max-w-5xl mx-auto mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-300/20 to-purple-300/20 dark:from-blue-500/20 dark:to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-gray-500 dark:text-gray-400" />
              <input
                type="text"
                placeholder="Search Courses by title, language, or author..."
                className="w-full pl-12 pr-4 py-4 bg-gray-100 dark:bg-[#1e1e2e] hover:dark:bg-[#2e2e3e] hover:bg-gray-200 text-gray-800 dark:text-white
                rounded-xl border border-gray-300 dark:border-[#313244] hover:border-gray-400 dark:hover:border-[#414155]
                placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200"
              />
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Filter tag */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-[#1e1e2e] rounded-lg ring-1 ring-gray-300 dark:ring-gray-800 w-full sm:w-auto">
              <Tag className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Languages:</span>
            </div>

            {/* Filter controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
                Product found
              </span>
              <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#1e1e2e] rounded-lg ring-1 ring-gray-300 dark:ring-gray-800 justify-center">
                <button>
                  <Grid className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
                <button>
                  <Layers className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <Products />
      </div>
    </div>
  );
}
