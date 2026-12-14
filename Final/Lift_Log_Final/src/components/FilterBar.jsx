import { useDispatch, useSelector } from "react-redux";
import { filterChanged } from "../store/filterSlice";
import { selectFilter } from "../store/selectors";

const FILTERS = [
  ["all", "All"],
  ["todo", "To do"],
  ["done", "Done"],
  ["favorites", "Favorites"],
];

export default function FilterBar() {
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <div role="group" aria-label="Filter exercises" className="flex rounded-xl bg-stone-200 p-1">
      {FILTERS.map(([value, label]) => (
        <button
          key={value}
          type="button"
          onClick={() => dispatch(filterChanged(value))}
          aria-pressed={filter === value}
          className={`min-h-10 flex-1 whitespace-nowrap rounded-lg font-medium ${filter === value ? "bg-white shadow-sm" : "text-stone-600"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
