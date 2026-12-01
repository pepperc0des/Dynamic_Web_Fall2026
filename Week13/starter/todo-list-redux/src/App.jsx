import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import TodoCreate from "./components/TodoCreate";
import TodoList from "./components/TodoList";
import TodoCount from "./components/TodoCount";
import { fetchTodos } from "./api";
import {
  todosLoaded,
  loadingFailed,
  selectIsLoading,
  selectError,
  selectTodoCount,
} from "./features/todoSlice";

const App = () => {
  const dispatch = useDispatch();
  // App only reads things that do NOT change when you tick a box. If it read
  // the todos array (or the remaining count) it would re-render on every tick,
  // and drag TodoList and every row along with it.
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const total = useSelector(selectTodoCount);

  useEffect(() => {
    // StrictMode runs this effect twice in dev. The flag means only the
    // second run dispatches, so devtools shows one todosLoaded, not two.
    let ignore = false;

    const load = async () => {
      try {
        const todos = await fetchTodos();
        if (!ignore) dispatch(todosLoaded(todos));
      } catch (err) {
        console.error(err);
        if (!ignore) {
          dispatch(
            loadingFailed(
              "Could not reach the server. Is `npm run server` running?",
            ),
          );
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [dispatch]);

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>
      <TodoCreate />

      {isLoading && <p className="text-gray-500">Loading your todos...</p>}

      {error && <p className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

      {!isLoading && !error && total === 0 ? (
        <p className="text-gray-500">Nothing yet. Add something above.</p>
      ) : (
        <TodoList />
      )}

      <TodoCount />
    </div>
  );
};

export default App;
