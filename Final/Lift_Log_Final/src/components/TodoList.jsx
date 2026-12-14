import { useSelector } from "react-redux";
import { selectVisibleTodos, selectFilter } from "../store/selectors";
import TodoItem from "./TodoItem";

const EMPTY = {
  all: "No exercises yet. Add one above.",
  todo: "Everything's done. Nice work.",
  done: "Nothing finished yet.",
  favorites: "No favorites yet. Tap ☆ on an exercise to pin it.",
};

export default function TodoList() {
  const todos = useSelector(selectVisibleTodos);
  const filter = useSelector(selectFilter);

  if (!todos.length) return <p className="py-8 text-center text-stone-500">{EMPTY[filter]}</p>;

  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
