import { useReducer, useState } from "react";
import { useDispatch } from "react-redux";
import { logSession } from "../store/todosSlice";
import { sessionReducer, initialSession, STEP, MAX_SETS } from "../reducers/sessionReducer";
import { formatWeight } from "../weight";
import Button from "./Button";

const Stepper = ({ label, value, onMinus, onPlus }) => (
  <div className="flex flex-1 flex-col items-center gap-1">
    <span className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</span>
    <div className="flex items-center gap-2">
      <button type="button" onClick={onMinus} aria-label={`Less ${label}`} className="size-11 rounded-full bg-stone-100 text-xl">
        −
      </button>
      <span className="min-w-24 text-center text-lg font-semibold tabular-nums">{value}</span>
      <button type="button" onClick={onPlus} aria-label={`More ${label}`} className="size-11 rounded-full bg-stone-100 text-xl">
        +
      </button>
    </div>
  </div>
);

export default function SetLogger({ todo, onDone }) {
  const [session, sessionDispatch] = useReducer(sessionReducer, todo.weight, initialSession);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const finish = async () => {
    setSaving(true);
    setError("");
    try {
      await dispatch(logSession({ id: todo.id, sets: session.sets })).unwrap();
      onDone();
    } catch (err) {
      setError(`Couldn't save: ${err.message}`);
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Stepper
          label="Weight"
          value={formatWeight(session.weight)}
          onMinus={() => sessionDispatch({ type: "weightChanged", by: -STEP })}
          onPlus={() => sessionDispatch({ type: "weightChanged", by: STEP })}
        />
        <Stepper
          label="Reps"
          value={session.reps}
          onMinus={() => sessionDispatch({ type: "repsChanged", by: -1 })}
          onPlus={() => sessionDispatch({ type: "repsChanged", by: 1 })}
        />
      </div>

      <Button variant="outline" onClick={() => sessionDispatch({ type: "setAdded" })} disabled={session.sets.length >= MAX_SETS}>
        + Add set {session.sets.length + 1}
      </Button>

      {session.sets.length > 0 && (
        <ol className="flex flex-col gap-1">
          {session.sets.map((set, i) => (
            <li key={i} className="flex items-center justify-between rounded-lg bg-stone-50 px-3 py-2">
              <span>
                <span className="mr-2 text-stone-400">Set {i + 1}</span>
                {set.reps} reps · {formatWeight(set.weight)}
              </span>
              <button
                type="button"
                onClick={() => sessionDispatch({ type: "setRemoved", index: i })}
                aria-label={`Remove set ${i + 1}`}
                className="px-2 text-stone-400 hover:text-red-600"
              >
                ✕
              </button>
            </li>
          ))}
        </ol>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <Button grow onClick={finish} disabled={saving || session.sets.length === 0}>
          {saving ? "Saving…" : "Finish workout"}
        </Button>
        <Button variant="secondary" grow onClick={onDone}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
