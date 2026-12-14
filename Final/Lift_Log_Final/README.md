# Lift Log v2: React final

Lift Log from the midterm, rebuilt with what we covered after it:

- **Week 13:** Redux Toolkit replaces the Context API
- **Week 14, Class A:** `createAsyncThunk` moves the server calls out of the components and into the slice, so the todos slice's `reducers` is empty
- **useReducer** for the forms and the new set logger
- **Favorites**

## Walkthrough

Start with **`src/store/todosSlice.js`**. Quick notes in its comments explain what's going on, top to bottom.

## User story

> As someone who lifts a few times a week, I want to log each set I do during a workout, so that I can see whether I beat last time.

## Run it (two terminals)

```bash
npm install
npm run server   # json-server on http://localhost:3001
npm run dev      # Vite on http://localhost:5173

npm test         # reducer, slice and selector tests
```

## What changed since the midterm

| Midterm                         | Final                                                                  |
| ------------------------------- | ---------------------------------------------------------------------- |
| Context provider wrapper        | `<Provider store={store}>` in `main.jsx`                               |
| Context functions call `api.js` | Thunks in `store/todosSlice.js` call `api.js`; `reducers: {}` is empty |
| `useContext`                    | `useSelector` + selectors, and `useDispatch`                           |
| Several `useState`s per form    | One `formReducer` with named actions                                   |
| No way to log sets              | `SetLogger` with its own `sessionReducer`                              |
| No favorites                    | `favoritesSlice` + Favorites tab, pinned to the top                    |

## Where each concept is

**Redux Toolkit: `src/store/`**

- `store.js`: `configureStore` with three slices: `todos`, `filter`, `favorites`.
- `todosSlice.js`: every server call is a `createAsyncThunk` (fetch / create / edit / toggle / delete / logSession). `reducers` is empty; `extraReducers` handles `pending` / `fulfilled` / `rejected`, so loading and error states live in the store.
- `filterSlice.js`: the tabs. Plain synchronous reducer, no server.
- `favoritesSlice.js`: a list of ids. Its `extraReducers` listens for `deleteTodo.fulfilled`, so deleting an exercise also unfavorites it. Saved to `localStorage` with `preloadedState` + `store.subscribe`.
- `selectors.js`: `createSelector` memoized selectors. `selectVisibleTodos` reads from all three slices.
- Components call `.unwrap()` on thunks so a failed save can be caught with `try/catch`.

**useReducer: `src/reducers/`**

- `formReducer.js` (TodoCreate, TodoEdit): `changed`, `invalid`, `submitted`, `failed`, `succeeded`. A failed save keeps what you typed.
- `sessionReducer.js` (SetLogger): `weightChanged`, `repsChanged`, `setAdded`, `setRemoved`, `reset`. Sets stay local until **Finish workout** dispatches the `logSession` thunk.

**Which state lives where (and why)**

- **Redux store:** the exercise list, loading/error status, filter, favorites. Several components need these.
- **useReducer:** form typing and the sets in progress. These are complex, but only one component uses them.
- **useState:** whether a card shows view / edit / log. It's simple and local.

## Kept from the midterm

- Empty weight means bodyweight and saves as `null`, not 0 (`weight.js → toWeight`)
- PUT replaces the whole record, so thunks merge changes into the full todo first
- Old rows with no `weight`/`history` key still work
- `disabled` while saving, labels with `htmlFor`, 16px inputs, Vite ignores `db.json`
