export const initialForm = (values = { title: "", weight: "" }) => ({
  values,
  error: "",
  isSubmitting: false,
});

export function formReducer(state, action) {
  switch (action.type) {
    case "changed":
      return { ...state, values: { ...state.values, [action.name]: action.value }, error: "" };
    case "invalid":
      return { ...state, error: action.error };
    case "submitted":
      return { ...state, isSubmitting: true, error: "" };
    case "failed":
      return { ...state, isSubmitting: false, error: action.error };
    case "succeeded":
      return initialForm(action.values);
    default:
      throw new Error(`Unknown form action: ${action.type}`);
  }
}

export function validate(values) {
  if (!values.title.trim()) return "Give the exercise a name.";
  if (values.weight !== "" && !(Number(values.weight) > 0)) return "Weight must be a positive number, or blank for bodyweight.";
  return "";
}
