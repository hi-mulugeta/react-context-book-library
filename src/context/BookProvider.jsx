import React, { useReducer, useCallback } from "react";
import { BookContext } from "./BookContext";
import {
  bookReducer,
  initialState,
  BOOK_ACTIONS,
} from "../reducers/bookReducer";

export const BookProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookReducer, initialState);

  // Memoized actions to prevent unnecessary re-renders
  const addBook = useCallback((bookData) => {
    dispatch({ type: BOOK_ACTIONS.ADD_BOOK, payload: bookData });
  }, []);

  const removeBook = useCallback((bookId) => {
    dispatch({ type: BOOK_ACTIONS.REMOVE_BOOK, payload: bookId });
  }, []);

  const toggleFavorite = useCallback((bookId) => {
    dispatch({ type: BOOK_ACTIONS.TOGGLE_FAVORITE, payload: bookId });
  }, []);

  const loadBooks = useCallback((books) => {
    dispatch({ type: BOOK_ACTIONS.LOAD_BOOKS, payload: books });
  }, []);

  // Calculate derived state (kept out of reducer)
  const totalBooks = state.books.length;
  const favoriteBooks = state.books.filter((book) => book.isFavorite).length;
  const regularBooks = totalBooks - favoriteBooks;

  const value = {
    books: state.books,
    totalBooks,
    favoriteBooks,
    regularBooks,
    addBook,
    removeBook,
    toggleFavorite,
    loadBooks,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};
