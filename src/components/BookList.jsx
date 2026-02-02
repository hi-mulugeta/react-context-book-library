import React, { useContext } from "react";
import BookContext from "../context/BookContext";

const BookList = () => {
  // useContext hook gives us access to the context value
  const { books, removeBook, toggleFavorite } = useContext(BookContext);

  if (books.length === 0) {
    return <p className="no-books">No books in your library yet.</p>;
  }

  return (
    <div className="book-list">
      <h2>My Book Library ({books.length} books)</h2>
      <ul>
        {books.map((book) => (
          <li
            key={book.id}
            className={`book-item ${book.isFavorite ? "favorite" : ""}`}
          >
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>By {book.author}</p>
            </div>
            <div className="book-actions">
              <button
                onClick={() => toggleFavorite(book.id)}
                className={`favorite-btn ${book.isFavorite ? "active" : ""}`}
              >
                {book.isFavorite ? "❤️ Unfavorite" : "🤍 Favorite"}
              </button>
              <button
                onClick={() => removeBook(book.id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;
