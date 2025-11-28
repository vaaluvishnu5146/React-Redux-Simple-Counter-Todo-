import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./slices/counter.slice.js";
import TodosSlice from "./slices/todos.slice.js";

export default configureStore({
  reducer: {
    // yourReducer: yourReducerFunction,
    counter: CounterSlice,
    todos: TodosSlice,
  }, // Combine your reducers here
});
