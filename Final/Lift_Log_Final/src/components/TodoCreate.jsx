import { useReducer } from "react";
import { useDispatch } from "react-redux";
import { createTodo } from "../store/todosSlice";
import { formReducer, initialForm, validate } from "../reducers/formReducer";
import { toWeight } from "../weight";
import ExerciseFields from "./ExerciseFields";
import Button from "./Button";

export default function TodoCreate() {
  const [form, formDispatch] = useReducer(formReducer, undefined, () => initialForm());
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate(form.values);
    if (error) return formDispatch({ type: "invalid", error });

    formDispatch({ type: "submitted" });
    try {
      await dispatch(createTodo({ title: form.values.title.trim(), weight: toWeight(form.values.weight) })).unwrap();
      formDispatch({ type: "succeeded" });
    } catch (err) {
      formDispatch({ type: "failed", error: `Couldn't save: ${err.message}` });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
      <h2 className="text-lg font-semibold">Add an exercise</h2>
      <ExerciseFields idPrefix="create" values={form.values} dispatch={formDispatch} disabled={form.isSubmitting} />
      {form.error && (
        <p role="alert" className="text-sm text-red-600">
          {form.error}
        </p>
      )}
      <Button type="submit" disabled={form.isSubmitting}>
        {form.isSubmitting ? "Saving…" : "Add"}
      </Button>
    </form>
  );
}
