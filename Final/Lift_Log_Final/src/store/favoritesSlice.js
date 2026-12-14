import { createSlice } from "@reduxjs/toolkit";
import { deleteTodo } from "./todosSlice";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { ids: [] },
  reducers: {
    favoriteToggled(state, action) {
      const id = action.payload;
      if (state.ids.includes(id)) state.ids = state.ids.filter((f) => f !== id);
      else state.ids.push(id);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteTodo.fulfilled, (state, action) => {
      state.ids = state.ids.filter((f) => f !== action.payload);
    });
  },
});

export const { favoriteToggled } = favoritesSlice.actions;
export default favoritesSlice.reducer;
