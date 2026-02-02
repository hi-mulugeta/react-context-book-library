// Update BookStats.js to use theme context
import React from "react";
import { useBooks } from "../../hooks/useBooks";
import { useTheme } from "../../hooks/useTheme"; // Add this

const BookStats = () => {
  const { totalBooks, favoriteBooks, regularBooks } = useBooks();
  const { theme, isDarkMode } = useTheme(); // Actually use the theme

  // Theme-aware stat cards
  const statCards = [
    {
      title: "Total Books",
      value: totalBooks,
      icon: "📚",
      color: isDarkMode
        ? "from-blue-500 to-blue-700"
        : "from-blue-400 to-blue-600",
      bgColor: isDarkMode ? "bg-blue-900/20" : "bg-blue-50",
    },
    {
      title: "Favorite Books",
      value: favoriteBooks,
      icon: "⭐",
      color: isDarkMode
        ? "from-yellow-500 to-yellow-700"
        : "from-yellow-400 to-yellow-600",
      bgColor: isDarkMode ? "bg-yellow-900/20" : "bg-yellow-50",
    },
    {
      title: "Regular Books",
      value: regularBooks,
      icon: "📖",
      color: isDarkMode
        ? "from-green-500 to-green-700"
        : "from-green-400 to-green-600",
      bgColor: isDarkMode ? "bg-green-900/20" : "bg-green-50",
    },
    {
      title: "Favorite Rate",
      value: `${totalBooks > 0 ? Math.round((favoriteBooks / totalBooks) * 100) : 0}%`,
      icon: "📈",
      color: isDarkMode
        ? "from-purple-500 to-purple-700"
        : "from-purple-400 to-purple-600",
      bgColor: isDarkMode ? "bg-purple-900/20" : "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-6">
      <h2
        className="text-2xl font-bold 
                     text-gray-800 dark:text-white"
      >
        Library Statistics
        <span
          className="text-sm ml-2 font-normal 
                         text-gray-600 dark:text-gray-400"
        >
          (Theme: {theme})
        </span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} rounded-xl p-5 
                       border ${
                         isDarkMode ? "border-gray-700" : "border-gray-200"
                       } 
                       hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`text-2xl ${
                  isDarkMode ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {stat.icon}
              </div>
              <div
                className={`bg-gradient-to-br ${stat.color} 
                              p-2 rounded-lg shadow-sm`}
              >
                <span className="text-white font-bold text-lg">
                  {stat.value}
                </span>
              </div>
            </div>
            <h3
              className={`text-sm font-medium ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {stat.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookStats;
