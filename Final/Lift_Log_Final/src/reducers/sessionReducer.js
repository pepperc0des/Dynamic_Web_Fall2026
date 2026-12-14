export const STEP = 5;
export const MAX_SETS = 10;

export const initialSession = (startWeight) => ({
  weight: startWeight ?? null,
  reps: 8,
  sets: [],
});

export function sessionReducer(state, action) {
  switch (action.type) {
    case "weightChanged": {
      const next = (state.weight ?? 0) + action.by;
      return { ...state, weight: next > 0 ? next : null };
    }
    case "repsChanged":
      return { ...state, reps: Math.max(1, state.reps + action.by) };
    case "setAdded":
      if (state.sets.length >= MAX_SETS) return state;
      return { ...state, sets: [...state.sets, { weight: state.weight, reps: state.reps }] };
    case "setRemoved":
      return { ...state, sets: state.sets.filter((_, i) => i !== action.index) };
    case "reset":
      return initialSession(action.startWeight);
    default:
      throw new Error(`Unknown session action: ${action.type}`);
  }
}
