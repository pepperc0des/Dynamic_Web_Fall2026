import { useSelector, useDispatch } from "react-redux";
import { PRINTS } from "../data/prints";
import { itemAdded } from "../features/cartSlice";
import {
  filterChanged,
  favouritesOnlyToggled,
  selectColourFilter,
  selectShowFavouritesOnly,
  selectVisiblePrints,
} from "../features/uiSlice";
import {
  favouriteToggled,
  favouritesCleared,
  selectFavouriteIds,
} from "../features/favouritesSlice";

const SWATCH = {
  red: "bg-flat-red",
  blue: "bg-flat-blue",
  yellow: "bg-flat-yellow",
};

const FILTERS = ["all", "red", "blue", "yellow"];

const Catalog = () => {
  const dispatch = useDispatch();
  const colourFilter = useSelector(selectColourFilter);
  const favouriteIds = useSelector(selectFavouriteIds);
  const showFavouritesOnly = useSelector(selectShowFavouritesOnly);
  const visiblePrints = useSelector(selectVisiblePrints);

//   // Both filters apply at once: colour AND favourited.
//   const visible = PRINTS.filter(
//     (print) => colourFilter === "all" || print.colour === colourFilter,
//   ).filter((print) => !showFavouritesOnly || favouriteIds.includes(print.id));

  return (
    <section>
      <div className="flex border-b-4 border-ink">
        {FILTERS.map((filter) => {
          const isActive = filter === colourFilter;

          return (
            <button
              key={filter}
              onClick={() => dispatch(filterChanged(filter))}
              className={`flex-1 border-r-4 border-ink px-2 py-2 text-xs font-black uppercase ${
                isActive ? "bg-ink text-paper" : "bg-paper"
              }`}
            >
              {filter}
            </button>
          );
        })}

        <button
          onClick={() => dispatch(favouritesOnlyToggled())}
          aria-pressed={showFavouritesOnly}
          className={`flex flex-1 items-center justify-center gap-2 px-2 py-2 text-xs font-black uppercase ${
            showFavouritesOnly ? "bg-ink text-paper" : "bg-paper"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-3 w-3 border-2 ${
              showFavouritesOnly ? "border-paper bg-paper" : "border-ink bg-ink"
            }`}
          />
          Fav
        </button>
      </div>

      {visiblePrints.length === 0 && (
        <p className="border-b-4 border-ink px-4 py-6 text-sm">
          No prints match these filters.
        </p>
      )}

      <ul className="grid grid-cols-2">
        {visiblePrints.map((print) => {
          // Filled or empty comes from the store, not from useState.
          const isFavourite = favouriteIds.includes(print.id);

          return (
            <li key={print.id} className="border-b-4 border-r-4 border-ink">
              <div className={`relative h-28 ${SWATCH[print.colour]}`}>
                <button
                  onClick={() => dispatch(favouriteToggled(print.id))}
                  aria-pressed={isFavourite}
                  aria-label={
                    isFavourite
                      ? `Remove ${print.title} from favourites`
                      : `Add ${print.title} to favourites`
                  }
                  className={`absolute right-2 top-2 h-7 w-7 border-4 border-ink ${
                    isFavourite ? "bg-ink" : "bg-paper"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <div>
                  <p className="text-sm font-black uppercase">{print.title}</p>
                  <p className="text-xs">${print.price}</p>
                </div>

                <button
                  onClick={() => dispatch(itemAdded(print))}
                  className="border-4 border-ink bg-flat-yellow px-3 py-1 text-xs font-black uppercase"
                >
                  Add
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {favouriteIds.length > 0 && (
        <button
          onClick={() => dispatch(favouritesCleared())}
          className="w-full px-4 py-3 text-xs font-black uppercase tracking-widest underline"
        >
          Clear favourites
        </button>
      )}
    </section>
  );
};

export default Catalog;
