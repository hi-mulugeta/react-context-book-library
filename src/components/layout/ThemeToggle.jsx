import React from "react";
import { useTheme } from "../../hooks/useTheme";

const ThemeToggle = () => {
  const { toggleTheme, isDarkMode } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center space-x-2 px-4 py-2 rounded-lg 
               bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700
               text-gray-700 dark:text-gray-300 transition-colors duration-200
               border border-gray-200 dark:border-gray-700"
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
    >
      {isDarkMode ? (
        <>
          <span className="text-lg">☀️</span>
          <span className="font-medium">Light Mode</span>
        </>
      ) : (
        <>
          <span className="text-lg">🌙</span>
          <span className="font-medium">Dark Mode</span>
        </>
      )}
    </button>
  );
};

export default ThemeToggle;
