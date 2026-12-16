
import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  value: 0,
};
const counterSlice = createSlice({
  name: "counter",
  initialState,

  reducers: {
    // Increment counter
    increment: (state) => {
      state.value += 1;
    },

    // Decrement counter
    decrement: (state) => {
      state.value -= 1;
    },

    // Reset counter
    reset: (state) => {
      state.value = 0;
    },
  },
});

// Export actions
export const {
  increment,
  decrement,
  reset
} = counterSlice.actions;

// Export reducer
export default counterSlice.reducer;
