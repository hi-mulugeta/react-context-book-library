// Action types as constants to avoid typos
export const ADD_BOOK = "ADD_BOOK";
export const REMOVE_BOOK = "REMOVE_BOOK";
export const TOGGLE_FAVORITE = "TOGGLE_FAVORITE";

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

// The reducer function - pure function that takes state and action, returns new state
export const bookReducer = (state, action) => {
  switch (action.type) {
    case ADD_BOOK:
      return {
        ...state,
        books: [
          ...state.books,
          {
            id: Date.now(), // Simple unique ID
            title: action.payload.title,
            author: action.payload.author,
            isFavorite: false,
          },
        ],
      };

    case REMOVE_BOOK:
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };

    case TOGGLE_FAVORITE:
      return {
        ...state,
        books: state.books.map((book) =>
          book.id === action.payload
            ? { ...book, isFavorite: !book.isFavorite }
            : book,
        ),
      };

    default:
      return state;
  }
};
