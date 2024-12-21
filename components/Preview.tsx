"use client";

import React, { useState, useEffect } from "react";
import MarkdownPreview from "@uiw/react-markdown-preview";
import { motion } from "framer-motion";

interface PreviewProps {
  value: string;
}

const Preview = ({ value }: PreviewProps) => {
  const [sections, setSections] = useState<{ id: string; title: string; content: string }[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    // Parse Markdown into sections based on H1 (#) headings
    const parseSections = () => {
      const lines = value.split("\n");
      const parsedSections: { id: string; title: string; content: string }[] = [];
      let currentSection = { id: "", title: "", content: "" };

      lines.forEach((line) => {
        const headingMatch = line.match(/^#\s+(.*)/); // Match H1 headings only
        if (headingMatch) {
          // Push the current section to the list if it exists
          if (currentSection.title) {
            parsedSections.push(currentSection);
          }
          // Start a new section
          const id = headingMatch[1].toLowerCase().replace(/\s+/g, "-");
          currentSection = { id, title: headingMatch[1], content: "" };
        } else {
          currentSection.content += `${line}\n`;
        }
      });

      // Add the last section
      if (currentSection.title) {
        parsedSections.push(currentSection);
      }

      setSections(parsedSections);
    };

    parseSections();
  }, [value]);

  return (
    <motion.div
      className="p-4 rounded-xl border mt-4 bg-gray-100 dark:bg-gray-900 dark:border-gray-700 transition-all"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Navigation Links */}
      <div className="flex space-x-4 mb-6 overflow-x-auto text-sm font-medium text-gray-800 dark:text-gray-200">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id === activeSection ? null : section.id)}
            className={`cursor-pointer hover:underline whitespace-nowrap ${
              section.id === activeSection ? "font-bold text-blue-600" : ""
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Render Sections */}
      <div className="space-y-8">
        {sections.map((section) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: activeSection === section.id || activeSection === null ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className={`p-4 border-b border-gray-300 dark:border-gray-600 ${
              activeSection === section.id || activeSection === null ? "block" : "hidden"
            }`}
          >
            <h2 className="text-xl font-bold mb-2">{section.title}</h2>
            <MarkdownPreview source={section.content.trim()} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Preview;
