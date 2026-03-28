"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

const TabButton = ({ children, selectTab, active }) => {
  const { isDarkMode } = useTheme();

  return (
    <motion.button
      onClick={selectTab}
      className={`relative px-4 py-2 rounded-lg text-sm sm:text-base font-medium 
                 transition-all duration-300 ease-in-out
                 ${
                   active
                     ? isDarkMode
                       ? "bg-gradient-to-r from-solarized-accentGh to-[#3178c6] text-white shadow-lg"
                       : "bg-gradient-to-r from-solarized-blueUi to-[#1d4ed8] text-white shadow-md"
                     : isDarkMode
                     ? "text-solarized-base1 hover:text-white hover:bg-solarized-base01/20"
                     : "text-solarized-base01 hover:text-solarized-blueUi hover:bg-solarized-base1/10"
                 }
                 ${active ? "transform-none" : "hover:-translate-y-0.5"}
                 focus:outline-none focus:ring-2 
                 ${
                   isDarkMode
                     ? "focus:ring-solarized-accentGh/50"
                     : "focus:ring-solarized-blueUi/50"
                 }`}
      whileHover={{ scale: active ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={false}
      animate={{
        y: active ? -2 : 0,
        transition: { duration: 0.2 },
      }}
    >
      <span className="relative z-10">{children}</span>
      {active && (
        <motion.div
          className="absolute inset-0 rounded-lg opacity-20"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.button>
  );
};

export default TabButton;
