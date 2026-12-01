import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";
import { selectTodoIds } from "../features/todoSlice";

const TodoList = () => {
  // no props at all. TodoList was passing onDelete and onEdit straight
  // through without ever using them -- that is what prop drilling looks like,
  // and it is gone now.
  // It reads only the ids. Ticking a box does not change the ids, so this
  // list does not re-render -- each row reads its own todo.
  const ids = useSelector(selectTodoIds);

  const renderedTodos = ids.map((id) => {
    return <TodoItem key={id} id={id} />;
  });

  return <div>{renderedTodos}</div>;
};

export default TodoList;
