"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactPage = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [emailError, setEmailError] = useState(false); // New state for email validation
  const text = "Say Hello";

  const form = useRef<HTMLFormElement>(null);
  const template = process.env.NEXT_PUBLIC_TEMPLATE_ID || "";

  // Email Validation Function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(false);
    setSuccess(false);

    const emailInput = form.current?.elements.namedItem("user_email") as HTMLInputElement;

    if (!validateEmail(emailInput.value)) {
      setEmailError(true); // Set email validation error
      return;
    }
    setEmailError(false); // Clear email validation error

    emailjs
      .sendForm("service_bg1i3hs", template, form.current!, "blXx3o1nsRGktMsZ9")
      .then(
        () => {
          setSuccess(true);
          if (form.current) form.current.reset();
        },
        () => {
          setError(true);
        }
      );
  };

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="min-h-screen flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
        {/* TEXT CONTAINER */}
        <div className="lg:w-1/2 flex items-center justify-center text-4xl sm:text-5xl lg:text-6xl font-bold text-center lg:text-left text-gray-800 dark:text-gray-200">
          <div>
            {text.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: text.length * 0.1,
              }}
            >
              😊
            </motion.span>
          </div>
        </div>

        {/* FORM CONTAINER */}
        <form
          onSubmit={sendEmail}
          ref={form}
          className="lg:w-1/2 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 md:p-12 flex flex-col gap-6"
        >
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 text-center">
            Contact Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center">
            I’d love to hear from you! Please fill out the form below and I’ll
            get back to you as soon as possible.
          </p>

          <label htmlFor="user_message" className="text-gray-700 dark:text-gray-300">
            Your Message
          </label>
          <textarea
            id="user_message"
            name="user_message"
            rows={6}
            className="w-full bg-gray-50 dark:bg-gray-800 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Write your message here..."
          />

          <label htmlFor="user_email" className="text-gray-700 dark:text-gray-300">
            Your Email
          </label>
          <input
            id="user_email"
            name="user_email"
            type="email"
            className="w-full bg-gray-50 dark:bg-gray-800 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your email address"
          />
          {emailError && (
            <p className="text-red-600 text-sm mt-1">
              Please enter a valid email address.
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition duration-300"
          >
            Send Message
          </button>

          {success && (
            <p className="text-green-600 text-center mt-4">
              Your message has been sent successfully!
            </p>
          )}
          {error && (
            <p className="text-red-600 text-center mt-4">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
