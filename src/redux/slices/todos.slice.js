import { createSlice } from "@reduxjs/toolkit";

// A function that accepts an initial state, an object full of reducer functions,
// and a "slice name", and automatically generates action creators
// and action types that correspond to the reducers and state.
const TodosSlice = createSlice({
  name: "todos",
  initialState: { value: [] },
  reducers: {
    save: (state, action = { type: "", payload: "" }) => {
      state.value = [...state.value, action.payload];
    },
    markCompleted: (state, action = { type: "", payload: "" }) => {
      const title = action.payload;
      state.value.forEach((element) => {
        if (element.title === title) {
          element.isCompleted = !element.isCompleted;
        }
      });
    },
    remove: (state, action = { type: "", payload: "" }) => {
      state.value = state.value.filter((task) => task.title !== action.payload);
    },
  },
});

export const { save, remove, markCompleted } = TodosSlice.actions;

export default TodosSlice.reducer;
