import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filter",
  initialState: "all",
  reducers: {
    filterChanged: (_state, action) => action.payload,
  },
});

export const { filterChanged } = filterSlice.actions;
export default filterSlice.reducer;
