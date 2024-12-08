import { FaInstagram, FaLinkedinIn, FaTelegram, FaYoutube } from 'react-icons/fa';

export default function Footer() {

  return (
    <footer className="py-8 border-t border-gray-200 dark:border-gray-700">

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Logo and Social Icons */}
        <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start space-y-6 md:space-y-0">
          <div>
            <h2 className="text-3xl font-semibold text-yellow-600 dark:text-yellow-400">Tech Vision</h2>
          </div>
          <div className="flex space-x-4 text-red-600 dark:text-red-400">
            <a href="https://t.me/+QoSDOH2wTlZlNGZk" aria-label="Telegram">
              <FaTelegram />
            </a>
            <a href="https://www.youtube.com/@eyohat223" aria-label="YouTube">
              <FaYoutube />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 text-gray-700 dark:text-gray-300 text-sm">
          <div className="space-y-2">
            <a href="#" className="hover:underline">Home</a><br />
            <a href="/about-us" className="hover:underline">About us</a><br />
            <a href="#" className="hover:underline">Programs</a><br />
            <a href="#" className="hover:underline">Methodology</a><br />
          </div>
          <div className="space-y-2">
            <a href="#" className="hover:underline">Campuses</a><br />
            <a href="#" className="hover:underline">Application</a><br />
            <a href="#" className="hover:underline">Blog</a><br />
            <a href="#" className="hover:underline">Press</a><br />
          </div>
          <div className="space-y-2">
            <a href="#" className="hover:underline">Open a School</a><br />
            <a href="#" className="hover:underline">Hire our Students</a><br />
            <a href="#" className="hover:underline">Careers</a><br />
            <a href="#" className="hover:underline">Tech Vision, Inc.</a><br />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 dark:text-gray-400 text-xs">
          <p>© 2024 TV All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="/terms-of-use" className="hover:underline">Terms of Use</a>
            <a href="/privacy-policy" className="hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
