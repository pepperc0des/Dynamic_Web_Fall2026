const inputClass =
  "w-full min-w-0 rounded-lg border border-stone-300 px-3 py-2.5 focus:border-emerald-600 focus:outline-none";

export default function ExerciseFields({ idPrefix, values, dispatch, disabled }) {
  const onChange = (e) => dispatch({ type: "changed", name: e.target.name, value: e.target.value });

  return (
    <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <label htmlFor={`${idPrefix}-title`} className="text-sm font-medium text-stone-600">
          Exercise
        </label>
        <input
          id={`${idPrefix}-title`}
          name="title"
          value={values.title}
          onChange={onChange}
          disabled={disabled}
          placeholder="e.g. Deadlift"
          className={inputClass}
        />
      </div>
      <div className="flex w-full flex-col gap-1 sm:w-36">
        <label htmlFor={`${idPrefix}-weight`} className="text-sm font-medium text-stone-600">
          Weight (lb)
        </label>
        <input
          id={`${idPrefix}-weight`}
          name="weight"
          type="number"
          inputMode="decimal"
          min="0"
          step="2.5"
          value={values.weight}
          onChange={onChange}
          disabled={disabled}
          placeholder="Bodyweight"
          className={inputClass}
        />
      </div>
    </div>
  );
}
