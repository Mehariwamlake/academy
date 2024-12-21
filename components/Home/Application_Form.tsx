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
        <div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-6xl lg:pt-60">
          <div>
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
            😊
          </div>
        </div>
        {/* FORM CONTAINER */}
        <div>
            <div id="ff-compose"></div>
            <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSc_cYjlN5-faQBcBmJT1NTrAmd-wRtNgSRGbNB6K8Q64pFdTA/viewform?embedded=true" width="640" height="1900" frameBorder="0">Loading…</iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default ApplyPage;