import { createSlice } from "@reduxjs/toolkit";

// A function that accepts an initial state, an object full of reducer functions,
// and a "slice name", and automatically generates action creators
// and action types that correspond to the reducers and state.
const CounterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, reset } = CounterSlice.actions;

export default CounterSlice.reducer;
