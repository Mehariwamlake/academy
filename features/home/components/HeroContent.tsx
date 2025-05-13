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
import { Button } from "@/components/ui/button";


const text = "50+ Learners Enrolled";
const HeroContent = () => {
  const { t } = useTranslation('translation');
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering logic
  }, []);
  const changeLanguage = (lang: string) => {
    i18next.changeLanguage(lang);
  };
  return (
    <div>

      <motion.div
        initial="hidden"
        animate="visible"
        className="flex flex-row items-center justify-center px-20 mt-10 w-full dark:bg-transparent bg-transparent"
      >
        <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">


          <motion.div
            variants={slideInFromLeft(0.5)}
            className="flex flex-col gap-4 sm:gap-6 text-4xl sm:text-6xl font-bold dark:text-white text-black max-w-full sm:max-w-[800px] w-auto h-auto"
          >
            <span>
              {t('Home.welcom1')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r dark:from-purple-500 dark:to-cyan-50  from-purple-500 to to-cyan-900">
                {" "}{t('Home.welcom2')}{" "}
              </span>
              <span className="text-2xl sm:text-4xl">{t('Home.welcom3')}</span>
            </span>
          </motion.div>


          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-lg dark:text-gray-400 text-gray-800 my-5 max-w-[600px]"
          >
            {t('Home.learn-web')}
          </motion.p>
          <motion.div
            variants={slideInFromLeft(1)}
            className="flex space-x-4 mt-4"
          >
            <Link href="/apply" aria-label="Apply for courses">
              <Button className="text-sm px-6 py-2 border border-gray-500 dark:text-white text-gray-900 bg-transparent dark:hover:bg-gray-600 hover:bg-gray-300" size="lg">
                Apply Here!
              </Button>
            </Link>

            <Link href="/home">
              <Button className="text-sm px-6 py-2 border border-gray-500 dark:text-white text-gray-900 bg-transparent dark:hover:bg-gray-600 hover:bg-gray-300" size="lg">
                Get Started
              </Button>
            </Link>
          </motion.div>

          {/* Animated Text */}
          <motion.div
            className="text-center lg:text-left text-base md:text-lg font-semibold text-[#231f20] tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            {isClient &&
              text.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ color: "#231f20" }}
                  animate={{ color: ["#00d38d", "#00d38d", "#f54245", "#48f542"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                  className={index < 3 ? "text-lg sm:text-xl font-bold" : "text-sm sm:text-base md:text-lg"}
                >
                  {letter === " " ? "\u00A0" : letter} {/* Use non-breaking space for spaces */}
                </motion.span>
              ))}
          </motion.div>
        </div>



        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full h-full flex justify-center items-center "
        >
          <Image
            src="/home/mainIconsdark.svg"
            alt="work icons"
            height={650}
            width={650}
            className="w-[300px] sm:w-[650px] h-auto"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroContent;
