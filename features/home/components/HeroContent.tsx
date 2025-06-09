// (same imports and setup)
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
} from "@/lib/motion";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import '../lang/index';
import i18next from 'i18next';
import Link from "next/link";

const text = "50+ Learners Enrolled";

const HeroContent = () => {
  const { t } = useTranslation("translation");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const changeLanguage = (lang: string) => {
    i18next.changeLanguage(lang);
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-8 mt-4">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 items-center gap-16 md:gap-24">
        {/* LEFT */}
        <div className="flex flex-col gap-5 text-white mt-12">
          <motion.h1
            variants={slideInFromLeft(0.5)}
            initial="hidden"
            animate="visible"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
          >
            {t("Home.welcom1")}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              {t("Home.welcom2")}
            </span>
          </motion.h1>

          <motion.p
            variants={slideInFromLeft(0.8)}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-gray-300 max-w-xl"
          >
            {t("Home.welcom3")}
          </motion.p>

          <motion.p
            variants={slideInFromLeft(1)}
            initial="hidden"
            animate="visible"
            className="text-sm sm:text-base text-gray-400"
          >
            {t("Home.learn-web")}
          </motion.p>

          {/* 🌟 Custom Welcome Section */}
          <motion.div
            variants={slideInFromLeft(1.1)}
            initial="hidden"
            animate="visible"
            className="bg-transparent p-6 rounded-2xl shadow-xl mt-6 text-white space-y-6"
          >
            

            {/* Self-paced Block */}
            <div className="rounded-lg p-4 border border-white/20 space-y-2">
              <p className="text-sm sm:text-base">
                ✅ <strong>Self-paced courses</strong> – Learn at your own speed with hands-on projects and industry-relevant content.
              </p>
              <p className="text-xs sm:text-sm text-yellow-300">
                🎁 Includes 1 free mock interview to help you prepare for job opportunities.
              </p>
              <Link href="/home">
                <button className="mt-2 inline-block px-4 py-2 text-sm font-semibold rounded bg-cyan-600 hover:bg-cyan-700 transition w-full">
                  🎯 Get Started
                </button>
              </Link>
            </div>

            {/* Instructor-led Block */}
            <div className="rounded-lg p-4 border border-white/20 space-y-2">
              <p className="text-sm sm:text-base">
                ✅ <strong>Instructor-led intensive programs</strong> – Get guided by expert instructors in a structured, career-focused environment.
              </p>
              <p className="text-xs sm:text-sm text-green-300">
                🎯 Includes unlimited mock interviews until you get hired!
              </p>
              <Link href="/apply">
                <button className="mt-2 inline-block px-4 py-2 text-sm font-semibold rounded bg-purple-600 hover:bg-purple-700 transition w-full">
                  🚀 Apply Now
                </button>
              </Link>
            </div>
          </motion.div>


         

          {/* Animated Text */}
          <motion.div
            className="mt-10 text-sm sm:text-base font-medium tracking-wide text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.7 }}
          >
            {isClient &&
              text.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ color: "#fff" }}
                  animate={{
                    color: ["#00d38d", "#00d38d", "#f54245", "#48f542"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
          </motion.div>

          <h1 className="mt-20 text-[40px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center">
            Courses
          </h1>
        </div>

        {/* RIGHT */}
        <motion.div
          variants={slideInFromRight(0.8)}
          initial="hidden"
          animate="visible"
          className="hidden md:flex justify-center items-center"
        >
          <Image
            src="/home/mainIconsdark.svg"
            alt="hero graphic"
            width={600}
            height={600}
            className="w-full max-w-md md:max-w-lg lg:max-w-xl h-auto drop-shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroContent;
