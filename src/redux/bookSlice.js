import { createSlice } from '@reduxjs/toolkit';
import { books } from '../utils/mockData';

// Initial state me mock books daal diye
const initialState = {
  items: books,
};

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    // Naya book add karne ke liye
    addBook: (state, action) => {
      // Naya book list ke start me hona chahiye (requirement)
      state.items.unshift({
        ...action.payload,
        id: Date.now(), // Unique id ke liye timestamp use kiya
        rating: action.payload.rating || 0 // Default rating 0 agar nahi di toh
      });
    },
  },
});

export const { addBook } = bookSlice.actions;
export default bookSlice.reducer;
