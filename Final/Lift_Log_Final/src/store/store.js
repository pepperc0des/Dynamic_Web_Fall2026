import { combineReducers, configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";
import filterReducer from "./filterSlice";
import favoritesReducer from "./favoritesSlice";

const FAVORITES_KEY = "liftlog-favorites";

const rootReducer = combineReducers({
  todos: todosReducer,
  filter: filterReducer,
  favorites: favoritesReducer,
});

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "null");
    if (Array.isArray(saved) && saved.every((id) => typeof id === "number")) return { ids: saved };
  } catch {}
  return { ids: [] };
}

export function makeStore(preloadedState) {
  return configureStore({ reducer: rootReducer, preloadedState });
}

export const store = makeStore({ favorites: loadFavorites() });

let lastIds = store.getState().favorites.ids;
store.subscribe(() => {
  const { ids } = store.getState().favorites;
  if (ids === lastIds) return;
  lastIds = ids;
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {}
});
