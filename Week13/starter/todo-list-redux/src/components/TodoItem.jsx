import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import TodoEdit from "./TodoEdit";
import { deleteTodo, patchTodo } from "../api";
import {
  selectTodoById,
  todoRemoved,
  todoUpdated,
} from "../features/todoSlice";

const TodoItem = (props) => {
  const { id } = props;
  const dispatch = useDispatch();
  // the row reads its own todo out of the store, so the checkbox below
  // shows whatever the store says -- not a copy kept in this component
  const todo = useSelector((state) => selectTodoById(state, id));
  // STILL local state, and still correct. Nobody else cares whether this
  // row is being edited, so it does not go in the store.
  const [showEdit, setShowEdit] = useState(false);

  // just deleted: the list is about to drop this row, draw nothing meanwhile
  if (!todo) {
    return null;
  }

  const handleDelete = async () => {
    await deleteTodo(id);
    dispatch(todoRemoved(id));
  };

  const handleToggle = async () => {
    // PATCH: change done, leave the title alone
    const updated = await patchTodo(id, { done: !todo.done });
    dispatch(todoUpdated(updated));
  };

  const handleEditClick = () => {
    setShowEdit(!showEdit);
  };

  const handleSubmit = async (id, newTitle) => {
    const updated = await patchTodo(id, { title: newTitle });
    dispatch(todoUpdated(updated));
    setShowEdit(false);
  };

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />;
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={Boolean(todo.done)}
          onChange={handleToggle}
          className="h-4 w-4"
        />
        <span className={todo.done ? "text-gray-400 line-through" : ""}>
          {todo.title}
        </span>
      </label>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
