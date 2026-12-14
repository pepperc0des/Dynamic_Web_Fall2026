import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api";

// v4 of the todo list: useState -> useReducer -> context -> redux
// same app, just moved where the state lives

// status: idle / loading / succeeded / failed
const initialState = { items: [], status: "idle", error: null };

function fullRecord(items, id, changes) {
  const current = items.find((t) => t.id === id);
  if (!current) throw new Error(`No exercise with id ${id}`);
  return { weight: null, history: [], ...current, ...changes };
}

const replaceInList = (state, action) => {
  const i = state.items.findIndex((t) => t.id === action.payload.id);
  if (i !== -1) state.items[i] = action.payload;
};

export const createTodo = createAsyncThunk("todos/create", ({ title, weight }) =>
  api.createTodo({ title, weight, done: false, history: [] })
);

export const editTodo = createAsyncThunk("todos/edit", ({ id, changes }, { getState }) =>
  api.replaceTodo(fullRecord(getState().todos.items, id, changes))
);

export const toggleTodo = createAsyncThunk("todos/toggle", (id, { getState }) => {
  const { items } = getState().todos;
  const done = !items.find((t) => t.id === id)?.done;
  return api.replaceTodo(fullRecord(items, id, { done }));
});

export const deleteTodo = createAsyncThunk("todos/delete", (id) => api.deleteTodo(id));

export const logSession = createAsyncThunk("todos/logSession", ({ id, sets }, { getState }) => {
  const { items } = getState().todos;
  const current = fullRecord(items, id, {});
  const weights = sets.map((s) => s.weight).filter((w) => w !== null);
  const weight = weights.length ? Math.max(...weights) : current.weight;
  const history = [...(current.history ?? []), { date: new Date().toISOString(), sets }];
  return api.replaceTodo(fullRecord(items, id, { history, done: true, weight }));
});

// server call lives here now, not in the component
// component just does dispatch(fetchTodos())
export const fetchTodos = createAsyncThunk("todos/fetch", () => api.getTodos());

const todosSlice = createSlice({
  name: "todos",
  initialState,
  // empty on purpose - nothing changes the list until the server answers
  reducers: {},
  // all changes come in here: pending / fulfilled / rejected
  // this is what drives the loading + error screens
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(editTodo.fulfilled, replaceInList)
      .addCase(toggleTodo.fulfilled, replaceInList)
      .addCase(logSession.fulfilled, replaceInList)
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

// filter + favorites slices DO have reducers bc they never hit the server
export default todosSlice.reducer;
