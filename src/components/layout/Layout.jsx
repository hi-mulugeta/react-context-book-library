import React from "react";
import Header from "./Header";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header />

      <main className="container mx-auto px-4 py-8">{children}</main>

      <footer className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Built with React Context API • State management with useReducer
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Each component accesses context via custom hooks
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
