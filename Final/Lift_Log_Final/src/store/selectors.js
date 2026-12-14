import { createSelector } from "@reduxjs/toolkit";

export const selectAllTodos = (state) => state.todos.items;
export const selectStatus = (state) => state.todos.status;
export const selectError = (state) => state.todos.error;
export const selectFilter = (state) => state.filter;
export const selectFavoriteIds = (state) => state.favorites.ids;
export const selectIsFavorite = (id) => (state) => state.favorites.ids.includes(id);

export const selectVisibleTodos = createSelector(
  [selectAllTodos, selectFilter, selectFavoriteIds],
  (items, filter, favoriteIds) => {
    let list = items;
    if (filter === "todo") list = items.filter((t) => !t.done);
    if (filter === "done") list = items.filter((t) => t.done);
    if (filter === "favorites") list = items.filter((t) => favoriteIds.includes(t.id));
    const rank = (id) => (favoriteIds.includes(id) ? 0 : 1);
    return [...list].sort((a, b) => rank(a.id) - rank(b.id));
  }
);

export const selectProgress = createSelector([selectAllTodos], (items) => ({
  done: items.filter((t) => t.done).length,
  total: items.length,
}));
