import { useReducer } from "react";
import { useDispatch } from "react-redux";
import { editTodo } from "../store/todosSlice";
import { formReducer, initialForm, validate } from "../reducers/formReducer";
import { toWeight } from "../weight";
import ExerciseFields from "./ExerciseFields";
import Button from "./Button";

export default function TodoEdit({ todo, onDone }) {
  const [form, formDispatch] = useReducer(formReducer, undefined, () =>
    initialForm({ title: todo.title, weight: todo.weight == null ? "" : String(todo.weight) })
  );
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate(form.values);
    if (error) return formDispatch({ type: "invalid", error });

    formDispatch({ type: "submitted" });
    try {
      await dispatch(
        editTodo({ id: todo.id, changes: { title: form.values.title.trim(), weight: toWeight(form.values.weight) } })
      ).unwrap();
      onDone();
    } catch (err) {
      formDispatch({ type: "failed", error: `Couldn't save: ${err.message}` });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <ExerciseFields idPrefix={`edit-${todo.id}`} values={form.values} dispatch={formDispatch} disabled={form.isSubmitting} />
      {form.error && (
        <p role="alert" className="text-sm text-red-600">
          {form.error}
        </p>
      )}
      <div className="flex gap-2">
        <Button type="submit" grow disabled={form.isSubmitting}>
          {form.isSubmitting ? "Saving…" : "Save"}
        </Button>
        <Button variant="secondary" grow onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
