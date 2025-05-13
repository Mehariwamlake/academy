"use client";
import React from "react";

import { motion } from "framer-motion";
import { slideInFromTop } from "@/lib/motion";
import Image from "next/image";

const Encryption = () => {
  return (
    <>
      <motion.div
        variants={slideInFromTop}
        className="text-[40px] font-medium text-center dark:text-gray-200 text-gray-700"
      >
        Performance
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          {" "}
          &{" "}
        </span>
        Security
      </motion.div>
      <div className="flex flex-row relative items-center justify-center min-h-screen w-full h-full  dark:bg-transparent dark:opacity-30  dark:bg-[rgb(58,62,85)] bg-[rgb(228,228,232)]  sm:mb-32 mb-10">
        

        <div className="flex flex-col items-center justify-center translate-y-[-50px] absolute z-[20] w-auto h-auto">
          <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
            <Image
              src="/home/LockTop.png"
              alt="Lock top"
              width={50}
              height={50}
              className="w-[50px] translate-y-5 transition-all duration-200 group-hover:translate-y-11"
            />
            <Image
              src="/home/LockMain.png"
              alt="Lock Main"
              width={70}
              height={70}
              className=" z-10"
            />
          </div>

          <div className="Welcome-box px-[15px] py-[4px] z-[20] brder my-[20px] border-[#7042f88b] opacity-[0.9]">
            <h1 className="Welcome-text text-[12px]">Encryption</h1>
          </div>
        </div>
        <div className="absolute z-[20] bottom-[10px] px-[5px]">
          <div className="cursive text-[20px] font-medium text-center dark:text-gray-300 text-gray-700">
            Secure your data with end-to-end encryption
          </div>
        </div>

        <div className="w-full flex items-start justify-center absolute opacity-0 dark:opacity-80">
          <video
            loop
            muted
            autoPlay
            playsInline
            preload="false"
            className="w-full h-auto"
            src="/home/encryption.webm/"
          />
        </div>
      </div>
    </>
  );
};

export default Encryption;
