'use client';
import { FaInstagram, FaLinkedinIn, FaTelegram, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from 'next/image';
import Link from "next/link";

export default function Footer() {
  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: { type: "spring", stiffness: 300 },
    },
    rest: { scale: 1, rotate: 0, transition: { duration: 0.3 } },
  };

  const linkVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.5 } },
  };

  return (
    <motion.footer
      className="py-8 border-t border-gray-200 dark:border-gray-700"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-full mx-auto px-6 lg:px-20 md:px-10">
        {/* Logo and Social Icons */}
        <div className="flex flex-col md:flex-row md:gap-48 lg:gap-72 xl:gap-80 items-center md:items-start space-y-6 md:space-y-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link href="/">
            
              <Image src="/logo.png" width={300} height={150} alt="Logo" />
           
            </Link>
            
          </motion.div>

          
          {/* Links */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 text-gray-700 dark:text-gray-300 text-sm 2xl:text-lg "
          initial="initial"
          animate="animate"
        >
          {[
            ["Home", "/", "About Us", "/about-us", "Contact Us", "/contact-us", "Methodology", "#"],
            ["Campuses", "#", "Application", "#", "Blog", "#", "Press", "#"],
            ["Open a Learing platform", "#", "Hire our Students", "#", "Careers", "#", "Tech Vision, Inc.", "#"],
          ].map((column, index) => (
            <motion.div key={index} className="space-y-2" variants={linkVariants}>
              {column.map((text, idx) =>
                idx % 2 === 0 ? (
                  <a key={idx} href={column[idx + 1]} className="hover:underline block">
                    {text}
                  </a>
                ) : null
              )}
            </motion.div>
          ))}
        </motion.div>
          
          
        </div>

        <motion.div
            className="flex space-x-4 text-[#00d38d] text-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {[
              { href: "https://t.me/+QoSDOH2wTlZlNGZk", label: "Telegram", icon: <FaTelegram /> },
              { href: "https://www.youtube.com/@Techvision9772", label: "YouTube", icon: <FaYoutube /> },
              { href: "https://www.instagram.com/techvision9772/", label: "Instagram", icon: <FaInstagram /> },
              { href: "#", label: "LinkedIn", icon: <FaLinkedinIn /> },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                aria-label={social.label}
                variants={socialIconVariants}
                whileHover="hover"
                initial="rest"
                className="cursor-pointer"
              >
                {social.icon}
              
              </motion.a>
            ))}
            
          </motion.div>
          <h1 className="text-gray-500 dark:text-white text-sm mt-4 2xl:text-lg">
            Follow us for the latest updates and insights around Tech Vision.
          </h1>

        {/* Bottom Section */}
        <motion.div
          className="mt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 dark:text-gray-400 text-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-base">
            © 2024 TV All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-base">
            <a href="/terms-of-use" className="hover:underline">
              Terms of Use
            </a>
            <a href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
