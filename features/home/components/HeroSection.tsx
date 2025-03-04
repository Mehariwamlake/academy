"use client";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import '../lang/index';
import i18next from 'i18next';


const text = "50+ Learners Enrolled";

export default function ClientComponent({}) {
  const { t } = useTranslation('translation');
  const [isClient, setIsClient] = useState(false);

  const items: { text: string; icon: string }[] = [
    { text: t('Home.time'), icon: "💼" },
    { text: t('Home.place'), icon: "💻" },
    { text: t('Home.experience'), icon: "🚀" },
  ];
  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering logic
  }, []);
  const changeLanguage = (lang: string) => {
    i18next.changeLanguage(lang);
  };

  return (
    
    
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-full flex flex-col-reverse lg:flex-row px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 gap-6 ">
        <button onClick={() => changeLanguage('en')}>en</button>
        <button onClick={() => changeLanguage('am')}>am</button>
        
     
        {/* TEXT CONTAINER */}
        <div className="w-full lg:w-3/4 xl:w-3/4 flex flex-col gap-6 md:gap-8 justify-center text-center lg:text-left">
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#00d38d]"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {t('Home.welcom1')}
          </motion.h1>
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#231f20] dark:text-[#F2F0EF]"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {t('Home.welcom2')}
          </motion.h2>
          <motion.p
            className="text-base md:text-lg lg:text-xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Learn web development basics like HTML, CSS, and JavaScript. Discover courses to become an expert in programming and software engineering.
          </motion.p>
          
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", staggerChildren: 0.2 }}
            className="text-sm sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 space-y-4"
          >
            {items.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex items-start gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg  shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-lg sm:text-2xl">{item.icon}</span>
                <span className="leading-relaxed">{item.text}</span>
              </motion.li>
            ))}
          </motion.ul>

          {/* Responsive Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <motion.div
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto duration-300 transition-all"
              )}
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/apply" aria-label="Apply for courses">
                Apply Now!
              </Link>
            </motion.div>
            <motion.div
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto duration-300 transition-all"
              )}
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <Link href="https://t.me/+QoSDOH2wTlZlNGZk" aria-label="Join our Telegram community">
                Join our community
              </Link>
            </motion.div>
          </div>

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

        {/* IMAGE CONTAINER */}
        <motion.div
          className="w-full lg:w-1/2 relative mb-8 lg:mb-0 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <Image
            src="/Web Development (300ppi).png"
            alt="Hero image representing a software engineer"
            className="object-contain w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-full"
            width={400}
            height={400}
            priority // Preloading the image
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
