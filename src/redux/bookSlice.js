import { createSlice } from '@reduxjs/toolkit';
import { initialBooks } from '../utils/mockData';

// books list for state
const initialState = {
  booksList: initialBooks,
};

const bookSlice = createSlice({
  name: 'libraryBooks',
  initialState,
  reducers: {
    // adding new book to the start
    addBook: (state, action) => {
      state.booksList.unshift({
        ...action.payload,
        id: Math.floor(Math.random() * 999999), 
        rating: action.payload.rating || 0
      });
    },
  },
});

export const { addBook } = bookSlice.actions;
export default bookSlice.reducer;
