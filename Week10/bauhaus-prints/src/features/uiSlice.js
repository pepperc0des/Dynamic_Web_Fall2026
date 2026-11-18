/*
  PART 6

  1. Which slice does "am I currently showing only favourites" belong in, and why?
     It belongs in uiSlice, next to colourFilter. The favourites slice owns a
     fact about the prints (which ones the user likes), while uiSlice owns facts
     about what the user is currently looking at. Turning the filter on or off
     never changes which prints are favourited, so it is view state, not
     favourites state.

  2. When the colour filter and the favourites filter are both on, what happens?
     I kept it as blue AND favourited: each filter narrows the list further, and
     turning one on does not turn the other off. I think this is what users
     expect, because filters on shopping sites usually stack. If someone picks
     blue and favourites, they want their favourite blue prints, not to lose
     the colour choice they just made.

  3. Where does the combining happen, Catalog.jsx or a selector, and why?
     I kept it in Catalog.jsx, because the colour filter already runs there and
     adding one more .filter() is the simplest change. Moving it into a selector
     gets awkward: the prints are not in the store, so the selector would have
     to import prints.js from outside the state and read from both ui and
     favourites, which means it doesn't clearly belong in either slice file.
     Also, .filter() returns a new array every time, so useSelector would think
     the result changed on every render, and fixing that would need
     memoization (createSelector).
*/
import { PRINTS } from "../data/prints";
import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",

  initialState: {
    colourFilter: "all",
    showFavouritesOnly: false,
  },

  reducers: {
    filterChanged(state, action) {
      state.colourFilter = action.payload;
    },

    favouritesOnlyToggled(state) {
      state.showFavouritesOnly = !state.showFavouritesOnly;
    },
  },
});

export const selectVisiblePrints = (state) => {
  const colour = state.ui.colourFilter;
  const favouritesOnly = state.ui.showFavouritesOnly;
  const favouriteIds = state.favourites.ids;

  return PRINTS.filter(
    (print) => colour === "all" || print.colour === colour,
  ).filter((print) => !favouritesOnly || favouriteIds.includes(print.id));
};

export const { filterChanged, favouritesOnlyToggled } = uiSlice.actions;

export const selectColourFilter = (state) => state.ui.colourFilter;

export const selectShowFavouritesOnly = (state) => state.ui.showFavouritesOnly;

export default uiSlice.reducer;
