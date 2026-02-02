// Action types as constants
export const BOOK_ACTIONS = {
  ADD_BOOK: "ADD_BOOK",
  REMOVE_BOOK: "REMOVE_BOOK",
  TOGGLE_FAVORITE: "TOGGLE_FAVORITE",
  UPDATE_BOOK: "UPDATE_BOOK",
  LOAD_BOOKS: "LOAD_BOOKS",
};

// Pure functions for state updates
const addBook = (state, book) => ({
  ...state,
  books: [...state.books, { ...book, id: Date.now(), isFavorite: false }],
});

const removeBook = (state, bookId) => ({
  ...state,
  books: state.books.filter((book) => book.id !== bookId),
});

const toggleFavorite = (state, bookId) => ({
  ...state,
  books: state.books.map((book) =>
    book.id === bookId ? { ...book, isFavorite: !book.isFavorite } : book,
  ),
});

// Main reducer - now much simpler
export const bookReducer = (state, action) => {
  switch (action.type) {
    case BOOK_ACTIONS.ADD_BOOK:
      return addBook(state, action.payload);

    case BOOK_ACTIONS.REMOVE_BOOK:
      return removeBook(state, action.payload);

    case BOOK_ACTIONS.TOGGLE_FAVORITE:
      return toggleFavorite(state, action.payload);

    case BOOK_ACTIONS.LOAD_BOOKS:
      return { ...state, books: action.payload };

    default:
      return state;
  }
};

// Initial state
export const initialState = {
  books: [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      isFavorite: true,
    },
    {
      id: 2,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      isFavorite: false,
    },
    { id: 3, title: "1984", author: "George Orwell", isFavorite: true },
  ],
};
