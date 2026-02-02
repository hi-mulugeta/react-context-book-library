import React, { useContext } from "react";
import BookContext from "../context/BookContext";

const BookStats = () => {
  // Access multiple values from context
  const { totalBooks, favoriteBooks } = useContext(BookContext);

  return (
    <div className="book-stats">
      <h2>Library Statistics</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Books</h3>
          <p className="stat-number">{totalBooks}</p>
        </div>
        <div className="stat-card">
          <h3>Favorite Books</h3>
          <p className="stat-number">{favoriteBooks}</p>
        </div>
        <div className="stat-card">
          <h3>Regular Books</h3>
          <p className="stat-number">{totalBooks - favoriteBooks}</p>
        </div>
      </div>
    </div>
  );
};

export default BookStats;
