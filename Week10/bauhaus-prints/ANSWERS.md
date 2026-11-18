# Favourites slice: answers

## 1. What is the action type string, and where do its two halves come from?

The action type is `favourites/favouriteToggled`, which I read off the Redux
DevTools. The first half, `favourites`, comes from the `name` I gave to
`createSlice`. The second half, `favouriteToggled`, is the name of the reducer
function inside `reducers`. Redux Toolkit joins them with a slash automatically.

## 2. Why a list of ids rather than a `favourite: true` flag on each print?

The catalogue lives in `prints.js`, which is outside the store and is not
state. To put a `favourite` flag on each print, I would first have to copy the
whole catalogue into the store, and then the store would be responsible for
keeping that copy in sync whenever a print is added, changed or removed. With a
list of ids, the store only owns the user's choices, and `prints.js` stays the
single source of truth for what the prints are.

## 3. A favourited print is removed from the catalogue. What happens?

The store holds onto an id that no longer points to anything. The grid still
works because it loops over the prints, not the ids, so the deleted print just
disappears. But the favourites count in the header still counts the missing id,
so it shows one more than the number of filled stars. A real app would clean up
ids that no longer match a print, for example by checking the favourites
against the catalogue when the app loads.

## Part 8: which optional part did I try?

I tried "Clear all favourites." It needed one reducer that sets the ids array
back to empty, and one button that dispatches it.
