import React, { useState, useContext } from "react";
import BookContext from "../context/BookContext";

const BookForm = () => {
  // Local form state
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Access context functions
  const { addBook } = useContext(BookContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() && author.trim()) {
      addBook(title, author);
      setTitle("");
      setAuthor("");
    }
  };

  return (
    <div className="book-form">
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author:</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default BookForm;
