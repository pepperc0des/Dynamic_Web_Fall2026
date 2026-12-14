import { useSelector } from "react-redux";
import { selectProgress } from "../store/selectors";

export default function Progress() {
  const { done, total } = useSelector(selectProgress);
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-sm text-emerald-100">
        <span>Today's workout</span>
        <span>
          {done} of {total} done
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-emerald-950/40"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full rounded-full bg-amber-300 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
