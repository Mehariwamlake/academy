"use client";
import { motion } from "framer-motion";

const ApplyPage = () => {
  const text = "Apply Here";

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* TEXT CONTAINER */}
        <div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-4xl sm:text-5xl lg:text-6xl lg:pt-60">
          <div className="text-center lg:text-left">
            {text.split("").map((letter, index) => (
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
            <span> 😊</span>
          </div>
        </div>
        {/* FORM CONTAINER */}
        <div className="flex-1 mt-8 lg:mt-0">
          <div id="ff-compose"></div>
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSc_cYjlN5-faQBcBmJT1NTrAmd-wRtNgSRGbNB6K8Q64pFdTA/viewform?embedded=true"
            className="w-full h-[700px] sm:h-[900px] md:h-[1100px] lg:h-[1500px] xl:h-[1900px]"
            frameBorder="0"
          >
            Loading…
          </iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default ApplyPage;
