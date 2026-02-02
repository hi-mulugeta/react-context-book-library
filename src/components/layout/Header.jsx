import React from "react";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header
      className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 
                     backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1
              className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 
                          bg-clip-text text-transparent"
            >
              📚 Book Library
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your books with React Context & Hooks
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Context is working!</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
