"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { sendEmailContact } from "@/features/home/actions/sendEmailContact";

const ContactPage = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const text = "Say Hello";
  const form = useRef<HTMLFormElement>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(false);
    setSuccess(false);

    const emailInput = form.current?.elements.namedItem("user_email") as HTMLInputElement;
    const messageInput = form.current?.elements.namedItem("user_message") as HTMLTextAreaElement;

    if (!emailInput || !messageInput) return;

    if (!validateEmail(emailInput.value)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);

    const formData = new FormData();
    formData.append("user_email", emailInput.value);
    formData.append("user_message", messageInput.value);

    try {
      await sendEmailContact(formData);
      setSuccess(true);
      form.current?.reset();
    } catch (err) {
      setError(true);
    }
  };

  return (
    <motion.div
      className="h-full bg-transparent text-white"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="min-h-screen flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 mt-20 mb-11">
        {/* TEXT CONTAINER */}
        <div className="lg:w-1/2 flex items-center justify-center text-4xl sm:text-5xl lg:text-6xl font-bold text-center lg:text-left">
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
              👋
            </motion.span>
            <p className="text-lg font-normal mt-4 leading-relaxed max-w-md text-gray-300">
              Got an idea, a project, or just want to say hi? Drop me a message —
              I’d love to chat with you! 🚀
            </p>
          </div>
        </div>

        {/* FORM CONTAINER */}
        <form
          onSubmit={handleSubmit}
          ref={form}
          className="lg:w-1/2 backdrop-blur-xl bg-white/10 rounded-xl shadow-2xl p-8 md:p-12 flex flex-col gap-6 border border-white/20 bg-opacity-65"
        >
          <h2 className="text-3xl font-bold text-white text-center">Let's Connect ✨</h2>
          <p className="text-sm text-gray-200 text-center">
            Whether it’s about collaboration, freelancing, or a friendly hello — I’m all ears.
          </p>

          <label htmlFor="user_message" className="text-sm font-medium text-white">
            Your Message
          </label>
          <textarea
            id="user_message"
            name="user_message"
            rows={6}
            className="w-full bg-white/20 text-white border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#00d38d] placeholder-gray-300"
            placeholder="Hey there! I wanted to reach out because..."
          />

          <label htmlFor="user_email" className="text-sm font-medium text-white">
            Your Email
          </label>
          <input
            id="user_email"
            name="user_email"
            type="email"
            className="w-full bg-white/20 text-white border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#00d38d] placeholder-gray-300"
            placeholder="you@example.com"
          />
          {emailError && (
            <p className="text-red-400 text-sm mt-1">
              Please enter a valid email address.
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#00d38d] hover:bg-[#00bd7d] text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            ✉️ Send Message
          </button>

          {success && (
            <p className="text-green-400 text-center mt-4">
              🎉 Message sent! I'll get back to you soon.
            </p>
          )}
          {error && (
            <p className="text-red-400 text-center mt-4">
              ❌ Oops! Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
