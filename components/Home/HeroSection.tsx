"use client";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type ClientComponentProps = {
  userId: string | null;
};

const text = "we have limited seats available";

export default function ClientComponent({ userId }: ClientComponentProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Ensure client-side rendering logic
  }, []);

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* IMAGE CONTAINER with Parallax Effect */}
        <motion.div
          className="h-1/2 lg:h-full lg:w-1/2 relative"
          initial={{ y: 0 }}
          whileHover={{ scale: 1.1 }}
          whileInView={{
            y: [-10, 10],
            opacity: [0.8, 1],
            transition: { repeat: Infinity, duration: 3 },
          }}
          viewport={{ once: false, amount: "all" }}
        >
          <Image
            src="/hero.png"
            alt="Hero image representing a software engineer"
            className="object-contain"
            width={400}
            height={400}
            priority // Preloading the image
          />
        </motion.div>

        {/* TEXT CONTAINER */}
        <div className="h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-8 items-center justify-center text-white">
          {/* Dynamic Text Animation */}
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-center"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Become a Software Engineer
          </motion.h1>
          <motion.h2
            className="text-xl md:text-2xl font-bold text-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Welcome to Tech Vision
          </motion.h2>
          <motion.p
            className="md:text-xl text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Discover courses that will lead you toward expertise in programming,
            development, and software engineering.
          </motion.p>

          {/* Responsive Buttons */}
          <div className="w-full flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.div
              className="bg-green-600 hover:bg-green-900 w-full sm:w-auto rounded-full px-6 py-3 text-white text-center cursor-pointer"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/apply" aria-label="Apply for courses">
                Apply Here
              </Link>
            </motion.div>
            {userId ? (
              <motion.div
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full sm:w-auto duration-300 transition-all"
                )}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <Link href="/learning/dashboard" aria-label="Go to your dashboard">
                  Get started
                </Link>
              </motion.div>
            ) : (
              <motion.div
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full sm:w-auto duration-300 transition-all"
                )}
                whileHover={{ scale: 1.05, rotate: 5 }}
              >
                <Link href="/sign-up" aria-label="Sign up for courses">
                  Sign up
                </Link>
              </motion.div>
            )}
            <motion.div
              className={cn(
                buttonVariants({ variant: "destructive", size: "lg" }),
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
            className="text-center text-lg font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            {isClient &&
              text.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.1,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            <span className="ml-2">😊</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
