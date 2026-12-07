import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    setTodos: (state, action) => {
      return action.payload;
    },
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    deleteTodo: (state, action) => {
      return state.filter((todo) => todo.id !== action.payload);
    },
    updateTodo: (state, action) => {
      return state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo,
      );
    },
    reset: () => {
      return [];
    },
  },
});

export const { setTodos, addTodo, deleteTodo, updateTodo, reset } =
  todoSlice.actions;
export const getAllTodos = (state) => state.todos;
export default todoSlice.reducer;
