import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTodo, deleteTodo } from "../store/todosSlice";
import { favoriteToggled } from "../store/favoritesSlice";
import { selectIsFavorite } from "../store/selectors";
import { formatWeight, isPersonalRecord, summarizeSets } from "../weight";
import TodoEdit from "./TodoEdit";
import SetLogger from "./SetLogger";
import Button from "./Button";

export default function TodoItem({ todo }) {
  const [mode, setMode] = useState("view");
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(todo.id));

  const history = todo.history ?? [];
  const last = history[history.length - 1];
  const pr = isPersonalRecord(history);

  return (
    <li className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => dispatch(toggleTodo(todo.id))}
          aria-label={`Mark ${todo.title} done`}
          className="mt-1 size-6 shrink-0 accent-emerald-700"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`text-lg font-semibold ${todo.done ? "text-stone-400 line-through" : ""}`}>{todo.title}</h3>
            {pr && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">New PR</span>}
          </div>
          <p className="text-stone-600">
            To beat: <span className="font-medium text-stone-900">{formatWeight(todo.weight)}</span>
          </p>
          {last && (
            <p className="text-sm text-stone-500">
              Last time ({new Date(last.date).toLocaleDateString()}): {summarizeSets(last.sets)}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => dispatch(favoriteToggled(todo.id))}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${todo.title} from favorites` : `Add ${todo.title} to favorites`}
          className={`-mr-2 -mt-2 size-11 shrink-0 text-2xl ${isFavorite ? "text-amber-500" : "text-stone-300 hover:text-amber-400"}`}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      {mode === "view" && (
        <div className="mt-3 flex gap-2">
          <Button grow onClick={() => setMode("log")}>
            Log sets
          </Button>
          <Button variant="secondary" onClick={() => setMode("edit")}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => dispatch(deleteTodo(todo.id))}>
            Delete
          </Button>
        </div>
      )}
      {mode === "edit" && (
        <div className="mt-4">
          <TodoEdit todo={todo} onDone={() => setMode("view")} />
        </div>
      )}
      {mode === "log" && (
        <div className="mt-4">
          <SetLogger todo={todo} onDone={() => setMode("view")} />
        </div>
      )}
    </li>
  );
}
