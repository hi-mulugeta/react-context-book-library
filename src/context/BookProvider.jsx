import React, { useReducer } from "react";
import BookContext from "./BookContext";
import { bookReducer, initialState } from "../reducers/bookReducer";

// Create the provider component
const BookProvider = ({ children }) => {
  // useReducer hook manages state with our reducer
  const [state, dispatch] = useReducer(bookReducer, initialState);

  // Action creators - functions that return action objects
  const addBook = (title, author) => {
    dispatch({
      type: "ADD_BOOK",
      payload: { title, author },
    });
  };

  const removeBook = (id) => {
    dispatch({
      type: "REMOVE_BOOK",
      payload: id,
    });
  };

  const toggleFavorite = (id) => {
    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: id,
    });
  };

  // Value object that will be available to all consumers
  const value = {
    books: state.books,
    addBook,
    removeBook,
    toggleFavorite,
    totalBooks: state.books.length,
    favoriteBooks: state.books.filter((book) => book.isFavorite).length,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

export default BookProvider;
