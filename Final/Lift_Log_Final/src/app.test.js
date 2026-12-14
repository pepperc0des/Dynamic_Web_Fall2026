import { describe, it, expect, vi } from "vitest";
import { formReducer, initialForm, validate } from "./reducers/formReducer";
import { sessionReducer, initialSession } from "./reducers/sessionReducer";
import { toWeight, bestOf, isPersonalRecord } from "./weight";

vi.mock("./api", () => {
  const db = [{ id: 1, title: "Plank", done: false }];
  return {
    getTodos: async () => db,
    createTodo: async (t) => ({ ...t, id: 2 }),
    replaceTodo: async (t) => t,
    deleteTodo: async (id) => id,
  };
});

const { makeStore } = await import("./store/store");
const todos = await import("./store/todosSlice");
const { filterChanged } = await import("./store/filterSlice");
const { favoriteToggled } = await import("./store/favoritesSlice");
const sel = await import("./store/selectors");

describe("weight helpers", () => {
  it("treats empty as bodyweight, not zero", () => {
    expect(toWeight("")).toBe(null);
    expect(toWeight("185")).toBe(185);
  });
  it("finds the number to beat", () => {
    expect(bestOf([{ weight: 135, reps: 5 }, { weight: 145, reps: 3 }])).toEqual({ kind: "weight", value: 145 });
    expect(bestOf([{ weight: null, reps: 20 }, { weight: null, reps: 25 }])).toEqual({ kind: "reps", value: 25 });
  });
  it("spots a personal record", () => {
    const h = [
      { date: "", sets: [{ weight: 135, reps: 5 }] },
      { date: "", sets: [{ weight: 140, reps: 3 }] },
    ];
    expect(isPersonalRecord(h)).toBe(true);
    expect(isPersonalRecord(h.slice(0, 1))).toBe(false);
  });
});

describe("formReducer", () => {
  it("keeps the typing when a save fails", () => {
    let s = initialForm();
    s = formReducer(s, { type: "changed", name: "title", value: "Deadlift" });
    s = formReducer(s, { type: "submitted" });
    expect(s.isSubmitting).toBe(true);
    s = formReducer(s, { type: "failed", error: "Network Error" });
    expect(s.values.title).toBe("Deadlift");
    expect(s.isSubmitting).toBe(false);
  });
  it("blocks an empty name", () => {
    expect(validate({ title: "  ", weight: "" })).not.toBe("");
    expect(validate({ title: "Squat", weight: "" })).toBe("");
  });
});

describe("sessionReducer", () => {
  it("steps weight down into bodyweight", () => {
    let s = initialSession(5);
    s = sessionReducer(s, { type: "weightChanged", by: -5 });
    expect(s.weight).toBe(null);
    s = sessionReducer(s, { type: "weightChanged", by: 5 });
    expect(s.weight).toBe(5);
  });
  it("adds and removes sets", () => {
    let s = initialSession(135);
    s = sessionReducer(s, { type: "setAdded" });
    s = sessionReducer(s, { type: "repsChanged", by: -2 });
    s = sessionReducer(s, { type: "setAdded" });
    expect(s.sets).toEqual([{ weight: 135, reps: 8 }, { weight: 135, reps: 6 }]);
    s = sessionReducer(s, { type: "setRemoved", index: 0 });
    expect(s.sets).toEqual([{ weight: 135, reps: 6 }]);
  });
});

describe("store", () => {
  it("loads, filters and logs a session", async () => {
    const store = makeStore();
    await store.dispatch(todos.fetchTodos());
    expect(sel.selectStatus(store.getState())).toBe("succeeded");

    await store.dispatch(todos.createTodo({ title: "Bench", weight: 135 }));
    expect(sel.selectProgress(store.getState())).toEqual({ done: 0, total: 2 });

    await store.dispatch(todos.logSession({ id: 2, sets: [{ weight: 145, reps: 5 }] }));
    const bench = sel.selectAllTodos(store.getState()).find((t) => t.id === 2);
    expect(bench.weight).toBe(145);
    expect(bench.done).toBe(true);
    expect(bench.history).toHaveLength(1);

    store.dispatch(filterChanged("todo"));
    expect(sel.selectVisibleTodos(store.getState()).map((t) => t.title)).toEqual(["Plank"]);
  });

  it("fills missing keys on old rows before a PUT", async () => {
    const store = makeStore();
    await store.dispatch(todos.fetchTodos());
    await store.dispatch(todos.editTodo({ id: 1, changes: { title: "Plank hold", weight: null } }));
    const plank = sel.selectAllTodos(store.getState()).find((t) => t.id === 1);
    expect(plank).toMatchObject({ title: "Plank hold", weight: null, history: [] });
  });

  it("pins favorites, filters them, and drops them on delete", async () => {
    const store = makeStore();
    await store.dispatch(todos.fetchTodos());
    await store.dispatch(todos.createTodo({ title: "Bench", weight: 135 }));
    store.dispatch(favoriteToggled(2));
    expect(sel.selectVisibleTodos(store.getState()).map((t) => t.title)).toEqual(["Bench", "Plank"]);
    store.dispatch(filterChanged("favorites"));
    expect(sel.selectVisibleTodos(store.getState()).map((t) => t.title)).toEqual(["Bench"]);
    await store.dispatch(todos.deleteTodo(2));
    expect(sel.selectFavoriteIds(store.getState())).toEqual([]);
  });
});
