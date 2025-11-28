import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.85 }}
      className="fixed top-6 right-6 p-3 bg-slate-700/60 dark:bg-yellow-400 shadow-lg 
                 rounded-full flex items-center justify-center z-50"
    >
      {theme === "dark" ? (
        <motion.span
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
        >
          🌞
        </motion.span>
      ) : (
        <motion.span
          initial={{ opacity: 0, rotate: 90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
        >
          🌙
        </motion.span>
      )}
    </motion.button>
  );
}
