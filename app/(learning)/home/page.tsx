"use client"
import { motion } from "framer-motion";
import { BookOpen,  Grid, Layers, Search, Tag} from "lucide-react";
import React from 'react';

export default function Page() {
    return (
        <div className="h-screen min-w-full bg-transparant flex items-center justify-center overflow-hidden">
            <div className="relative max-w-auto mx-auto px-4 py-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r
                             from-blue-500/10 to-purple-500/10 text-sm text-gray-400 mb-6"
                    >
                        <BookOpen className="w-4 h-4" />
                        Community Code Home
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-100 to-gray-300 text-transparent bg-clip-text mb-6"
                    >
                        Welcome To Tech Vision
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-400 mb-8"
                    >
                        We are changing the game to help you level-up your coding journey.
                    </motion.p>
                </div>
                {/* Filters Section */}
                <div className="relative max-w-5xl mx-auto mb-12 space-y-6">
                    {/* Search */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                        <div className="relative flex items-center">
                            <Search className="absolute left-4 w-5 h-5 text-gray-400" />
                            <input
                                type="text"

                                placeholder="Search Courses by title, language, or author..."
                                className="w-full pl-12 pr-4 py-4 bg-[#1e1e2e]/80 hover:bg-[#1e1e2e] text-white
                                          rounded-xl border border-[#313244] hover:border-[#414155] transition-all duration-200
                                          placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                    </div>

                    {/* Filters Bar */}
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-[#1e1e2e] rounded-lg ring-1 ring-gray-800">
                            <Tag className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-400">Languages:</span>
                        </div>

                        <div className="ml-auto flex items-center gap-3">
                            <span className="text-sm text-gray-500">
                                snippets found
                            </span>

                            {/* View Toggle */}
                            <div className="flex items-center gap-1 p-1 bg-[#1e1e2e] rounded-lg ring-1 ring-gray-800">
                                <button


                                >
                                    <Grid className="w-4 h-4" />
                                </button>
                                <button

                                >
                                    <Layers className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        
        </div>
    );
}
