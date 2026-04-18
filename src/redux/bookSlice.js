import { createSlice } from '@reduxjs/toolkit';
import { initialBooks } from '../utils/mockData';

// initialBooks ko state me daal diya
const initialState = {
  booksList: initialBooks,
};

const bookSlice = createSlice({
  name: 'myBooks',
  initialState,
  reducers: {
    // naya book top pe add ho jayega
    addBook: (state, action) => {
      // payload data leke unshift kiya
      state.booksList.unshift({
        ...action.payload,
        id: Math.floor(Math.random() * 100000), // random id generation for now
        rating: action.payload.rating || 0
      });
      // debug ke liye: console.log("Book added successfully!");
    },
  },
});

export const { addBook } = bookSlice.actions;
export default bookSlice.reducer;
