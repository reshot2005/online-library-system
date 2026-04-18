import { configureStore } from '@reduxjs/toolkit';
import bookReducer from './bookSlice';

// Store setup kiya
const store = configureStore({
  reducer: {
    books: bookReducer,
  },
});

export default store;
