export function toWeight(value) {
  if (value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function formatWeight(weight) {
  return weight === null || weight === undefined ? "Bodyweight" : `${weight} lb`;
}

export function bestOf(sets = []) {
  const weights = sets.map((s) => s.weight).filter((w) => w !== null);
  if (weights.length) return { kind: "weight", value: Math.max(...weights) };
  if (sets.length) return { kind: "reps", value: Math.max(...sets.map((s) => s.reps)) };
  return null;
}

export function isPersonalRecord(history = []) {
  if (history.length < 2) return false;
  const latest = bestOf(history[history.length - 1].sets);
  if (!latest) return false;
  const earlier = history
    .slice(0, -1)
    .map((h) => bestOf(h.sets))
    .filter((b) => b !== null && b.kind === latest.kind);
  if (!earlier.length) return false;
  return latest.value > Math.max(...earlier.map((b) => b.value));
}

export function summarizeSets(sets = []) {
  return sets.map((s) => (s.weight === null ? `${s.reps}` : `${s.reps}×${s.weight}`)).join(", ");
}
