import React from "react";
import { useBooks } from "../../hooks/useBooks";

const BookList = () => {
  const { books, removeBook, toggleFavorite } = useBooks();

  if (books.length === 0) {
    return (
      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400 italic">
          📚 No books in your library yet. Add some books!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        My Book Library <span className="text-blue-500">({books.length})</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {books.map((book) => (
          <div
            key={book.id}
            className={`
              rounded-lg p-4 transition-all duration-200
              ${
                book.isFavorite
                  ? "bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500"
                  : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
              }
              hover:shadow-lg dark:hover:shadow-gray-800/50
            `}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                  {book.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                  By {book.author}
                </p>
                <div className="mt-2">
                  <span
                    className={`
                    px-2 py-1 rounded-full text-xs font-medium
                    ${
                      book.isFavorite
                        ? "bg-yellow-100 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                    }
                  `}
                  >
                    {book.isFavorite ? "⭐ Favorite" : "📖 Reading"}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => toggleFavorite(book.id)}
                  className={`
                    px-3 py-1 rounded text-sm font-medium transition-colors
                    ${
                      book.isFavorite
                        ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800/50"
                        : "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800/50"
                    }
                  `}
                >
                  {book.isFavorite ? "Remove Fav" : "Add to Fav"}
                </button>

                <button
                  onClick={() => removeBook(book.id)}
                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
