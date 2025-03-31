import { motion } from "framer-motion";

interface FAQItemProps {
  index: number;
  question: string;
  answer: string;
  isOpen: boolean;
  toggleFAQ: (index: number) => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ index, question, answer, isOpen, toggleFAQ }) => {
  return (
    <div>
      <motion.div
        className="flex justify-between items-center p-4 bg-white rounded-lg shadow-lg dark:bg-transparent cursor-pointer hover:bg-gray-100 dark:hover:bg-transparent  transition-all"
        whileHover={{ scale: 1.05 }}
        onClick={() => toggleFAQ(index)}
      >
        <motion.div
          className="text-xl text-gray-800 dark:text-white font-semibold"
          whileHover={{ color: "#00d38d" }}
          transition={{ duration: 0.3 }}
        >
          {question}
        </motion.div>
        <motion.div
          className="transition-transform duration-300"
          animate={{ rotate: isOpen ? 180 : 0 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>

      {isOpen && (
        <motion.div
          className="p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 rounded-b-lg transition-all"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-gray-700 dark:text-gray-300">{answer}</p>
        </motion.div>
      )}
    </div>
  );
};

export default FAQItem;
