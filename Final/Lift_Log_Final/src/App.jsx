import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "./store/todosSlice";
import { selectStatus, selectError } from "./store/selectors";
import Progress from "./components/Progress";
import TodoCreate from "./components/TodoCreate";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";

export default function App() {
  const dispatch = useDispatch();
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="bg-emerald-800 px-4 pb-5 pt-6 text-white">
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          <h1 className="text-3xl font-bold tracking-tight">Lift Log</h1>
          <Progress />
        </div>
      </header>

      <main className="mx-auto flex max-w-xl flex-col gap-4 px-4 py-5">
        <TodoCreate />
        <FilterBar />
        {status === "loading" && (
          <p className="py-8 text-center text-stone-500">
            Loading your exercises…
          </p>
        )}
        {status === "failed" && (
          <div role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
            <p>
              Couldn't reach the server ({error}). Is{" "}
              <code>npm run server</code> running?
            </p>
            <button
              type="button"
              onClick={() => dispatch(fetchTodos())}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}
        {status === "succeeded" && <TodoList />}
      </main>
    </div>
  );
}
