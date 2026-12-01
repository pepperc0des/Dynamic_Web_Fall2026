/*
 *
 * Starting today I would use Context. This app is a list on one screen, and
 * Context already fixed the real problem the useState version had, which was
 * TodoList passing props it never used just to get them down to TodoItem.
 * Redux made me add a store, a slice, selectors and a second Provider for what
 * is really one array and two flags, and the things it gave back (devtools,
 * only the ticked row re-rendering) don't matter much with five todos. My answer
 * would change to Redux if the app had more screens or more data that
 * lots of components read and change, or if several people were working on it
 * and we needed every change to go through one place we can see and replay.
 *
 * STILL WRONG
 * await calls in App.jsx + TodoCreate.jsx + TodoItem.jsx: 5
 *   App 1 (fetchTodos), TodoCreate 1 (createTodo), TodoItem 3 (deleteTodo, patchTodo x2)
 *
 * Server stopped, click delete: the request fails, nothing catches the error,
 * so todoRemoved is never dispatched. The row stays, no message appears, and
 * the only sign is an "Uncaught (in promise)" error in the console.
 * What should happen: keep the row and show the user an error message.
 */
import { createSlice, createSelector } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",

  // Lifted straight out of the context Provider. Those three useState calls
  // were the state of this app, and this is the same three things in one
  // place. Note that only ONE of them is the todos: isLoading and error
  // describe the request, not the data.
  // There is NO count in here. The count is worked out from items, so it is
  // a selector, not state.
  initialState: {
    items: [],
    isLoading: true,
    error: null,
  },

  reducers: {
    // the server answered, replace the list with what was sent back
    todosLoaded(state, action) {
      state.items = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    loadingFailed(state, action) {
      state.error = action.payload;
      state.isLoading = false;
    },

    // payload: the new todo AS THE SERVER SENT IT BACK, id included
    todoAdded(state, action) {
      state.items.push(action.payload);
    },

    // payload: the id to remove
    todoRemoved(state, action) {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },

    // payload: the whole updated todo the server sent back from PATCH.
    // Used for both editing the title and ticking done -- either way the
    // server's copy is the truth, so swap ours for it.
    todoUpdated(state, action) {
      const index = state.items.findIndex(
        (todo) => todo.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const {
  todosLoaded,
  loadingFailed,
  todoAdded,
  todoRemoved,
  todoUpdated,
} = todoSlice.actions;

// define selectors here instead of on the fly in the component
// NOTE that state is like the store state once we are out of defining the slice
// write this the same way you would if is was in a component file
export const selectTodos = (state) => state.todos.items;
export const selectIsLoading = (state) => state.todos.isLoading;
export const selectError = (state) => state.todos.error;
export const selectTodoCount = (state) => state.todos.items.length;

// how many are left: derived from items, never stored
export const selectRemainingCount = (state) =>
  state.todos.items.filter((todo) => !todo.done).length;

// one todo, for a row to read itself out of the store
export const selectTodoById = (state, id) =>
  state.todos.items.find((todo) => todo.id === id);

export const selectTodoIds = createSelector([selectTodos], (items) =>
  items.map((todo) => todo.id),
);

export default todoSlice.reducer;
