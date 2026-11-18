/*
  DEVTOOLS (Week 10 HW part 2 / Assignment part 5) — read these off the
  Redux DevTools yourself, don't guess:
  Action type:  
    favourites    favourites: 
      ui/filterChanged
    What it changed: only the ui branch changed. colourFilter went from 'all'
    to 'blue'. The cart and favourites branches stayed the same.

    Action type for my toggle: favourites/favouriteToggled
  */

import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",

  initialState: {
    ids: [],
  },

  reducers: {
    // With one reducer, the reducer decides whether to add or remove
    // so the button never has to. With two reducers, the button has to pick which one to dispatch
    favouriteToggled(state, action) {
      const id = action.payload;

      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((entry) => entry !== id);
        return;
      }

      state.ids.push(id);
    },

    favouritesCleared(state) {
      state.ids = [];
    },
  },
});

export const { favouriteToggled, favouritesCleared } = favouritesSlice.actions;

export const selectFavouriteIds = (state) => state.favourites.ids;

export const selectFavouriteCount = (state) => state.favourites.ids.length;

export default favouritesSlice.reducer;
