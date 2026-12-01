import { useSelector } from "react-redux";
import { selectRemainingCount } from "../features/todoSlice";

// Its own component so that when the count changes, only this line
// re-renders -- not App, and not the list underneath it.
const TodoCount = () => {
  const remaining = useSelector(selectRemainingCount);

  return (
    <p className="mt-6 text-sm text-gray-500">
      {remaining} {remaining === 1 ? "thing" : "things"} left to do
    </p>
  );
};

export default TodoCount;
