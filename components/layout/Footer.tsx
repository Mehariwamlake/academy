import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-6 dark:bg-gray-900 dark:text-white">
      <div className="flex flex-col items-center">
        <a
          href="https://t.me/+QoSDOH2wTlZlNGZk"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 hover:text-[#1DA1F2] transition duration-200"
        >
          <Instagram className="h-5 w-5" />
          <span className="text-lg font-semibold">Join us on Telegram</span>
        </a>
        <div className="mt-4 text-sm opacity-80">
          © {new Date().getFullYear()} Tech Vision. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

